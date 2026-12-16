import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { OAuth2Client } from "google-auth-library";
import User from "../models/User.js";

// Instantiated without environment values because dotenv is loaded by server.js
// after its imports have been evaluated. The expected audience is passed per request.
const googleClient = new OAuth2Client();

const createAuthError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const redactDiagnosticMessage = (message, credential) => {
  let safeMessage = String(message ?? "Unknown Google token verification error");

  if (typeof credential === "string" && credential) {
    safeMessage = safeMessage.replaceAll(credential, "[REDACTED]");
  }

  for (const secret of [process.env.JWT_SECRET, process.env.MONGO_URI]) {
    if (secret) {
      safeMessage = safeMessage.replaceAll(secret, "[REDACTED_SECRET]");
    }
  }

  return safeMessage
    .replace(/\b[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/g, "[REDACTED_JWT]")
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[REDACTED_EMAIL]")
    .replace(/mongodb(?:\+srv)?:\/\/\S+/gi, "[REDACTED_MONGO_URI]");
};

const logGoogleTokenDiagnostics = (credential, error) => {
  const rawClientId = process.env.GOOGLE_CLIENT_ID;
  const clientId = rawClientId?.trim();
  const diagnostics = {
    googleClientIdConfigured: Boolean(clientId),
    googleClientIdHasSurroundingWhitespace: Boolean(rawClientId && rawClientId !== clientId),
    tokenSegmentCount: typeof credential === "string" ? credential.split(".").length : 0,
  };

  if (error) {
    console.error("[Google Auth] ID token verification failed", {
      ...diagnostics,
      errorName: error.name || "Error",
      errorMessage: redactDiagnosticMessage(error.message, credential),
    });
    return diagnostics;
  }

  console.info("[Google Auth] ID token verification started", diagnostics);
  return diagnostics;
};

const createToken = (user) => {
  if (!process.env.JWT_SECRET || !process.env.JWT_EXPIRES_IN) {
    throw createAuthError("JWT_SECRET e JWT_EXPIRES_IN devem estar configurados", 500);
  }

  return jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN,
    },
  );
};

const register = async (data) => {
  const { name, email, password, telefone } = data;

  if (!name || !email || !password) {
    throw new Error("Nome, email e senha são obrigatórios");
  }

  const userExist = await User.findOne({ email });

  if (userExist) {
    throw new Error("Já existe um usuário com este email");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    telephone: telefone,
    role: "user",
    ativo: true,
  });

  return user;
};

const login = async (data) => {
  const { email, password } = data;

  if (!email || !password) {
    throw new Error("Email e senha obrigatorios");
  }

  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    throw new Error("Email inválido");
  }

  if (user.ativo === false) {
    throw new Error("Usuario inativo");
  }

  if (!user.password) {
    throw new Error("Esta conta utiliza login com Google. Entre pelo botão do Google.");
  }

  const passwordIsCorrect = await bcrypt.compare(password, user.password);

  if (passwordIsCorrect === false) {
    throw new Error("Senha incorreta");
  }

  const token = createToken(user);

  return {
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      telephone: user.telephone,
      role: user.role,
      ativo: user.ativo,
    },
    token,
  };
};

const googleLogin = async (credential) => {
  const googleClientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const diagnostics = logGoogleTokenDiagnostics(credential);

  if (typeof credential !== "string" || !credential.trim()) {
    throw createAuthError("Token do Google não enviado", 400);
  }

  if (!googleClientId) {
    throw createAuthError("GOOGLE_CLIENT_ID não está configurado", 500);
  }

  let payload;
  try {
    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: googleClientId,
    });
    payload = ticket.getPayload();
  } catch (error) {
    logGoogleTokenDiagnostics(credential, error);
    throw createAuthError("Token do Google inválido", 401);
  }

  if (payload?.aud !== googleClientId) {
    console.error("[Google Auth] Verified token audience does not exactly match configured client ID", {
      ...diagnostics,
      audienceMatchesExactly: false,
    });
    throw createAuthError("O audience do token não corresponde ao GOOGLE_CLIENT_ID", 401);
  }

  console.info("[Google Auth] ID token verified", {
    ...diagnostics,
    audienceMatchesExactly: true,
  });

  const { sub: googleId, email, name, email_verified: emailVerified } = payload || {};
  if (!googleId || !email || !emailVerified) {
    throw createAuthError("A conta Google não possui email confirmado", 401);
  }

  const normalizedEmail = email.toLowerCase();
  let user = await User.findOne({ googleId });

  if (!user) {
    user = await User.findOne({ email: normalizedEmail });

    if (user?.googleId && user.googleId !== googleId) {
      throw createAuthError("Este email já está vinculado a outra conta Google", 409);
    }

    if (user?.ativo === false) {
      throw createAuthError("Usuario inativo", 403);
    }

    if (user) {
      user.googleId = googleId;
      await user.save();
    } else {
      user = await User.create({
        name: name || normalizedEmail,
        email: normalizedEmail,
        googleId,
        role: "user",
        ativo: true,
      });
    }
  }

  if (user.ativo === false) {
    throw createAuthError("Usuario inativo", 403);
  }

  const token = createToken(user);

  return {
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      telephone: user.telephone,
      role: user.role,
      ativo: user.ativo,
    },
    token,
  };
};

export default {
  register,
  login,
  googleLogin,
};
