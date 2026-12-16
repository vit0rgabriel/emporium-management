import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { OAuth2Client } from "google-auth-library";
import User from "../models/User.js";

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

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

  const token = jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN,
    },
  );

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
  if (!credential) {
    throw new Error("Token do Google não enviado");
  }

  const ticket = await googleClient.verifyIdToken({
    idToken: credential,
    audience: process.env.GOOGLE_CLIENT_ID,
  });

  const { sub: googleId, email, name } = ticket.getPayload();

  let user = await User.findOne({ email });

  if (!user) {
    user = await User.create({
      name,
      email,
      googleId,
      role: "user",
      ativo: true,
    });
  } else if (!user.googleId) {
    user.googleId = googleId;
    await user.save();
  }

  if (user.ativo === false) {
    throw new Error("Usuario inativo");
  }

  const token = jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN,
    },
  );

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
