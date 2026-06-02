import bcrypt from "bcrypt";
import crypto from "crypto";
import jwt from "jsonwebtoken";
import { prisma } from "../../config/prisma";

const JWT_SECRET = process.env.JWT_SECRET || "super-secret-key";
const JWT_REFRESH_SECRET =
  process.env.JWT_REFRESH_SECRET || "super-refresh-secret-key";

export const registerUser = async (
  fullName: string,
  email: string,
  password: string
) => {
  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    throw new Error("Email already exists");
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const user = await prisma.user.create({
    data: {
      fullName,
      email,
      passwordHash,
      role: "GUEST",
    },
    select: {
      id: true,
      fullName: true,
      email: true,
      role: true,
      createdAt: true,
    },
  });

  return user;
};

export const loginUser = async (email: string, password: string) => {
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw new Error("Invalid email or password");
  }

  if (user.status !== "ACTIVE") {
    throw new Error("Account is not active");
  }

  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

  if (!isPasswordValid) {
    throw new Error("Invalid email or password");
  }

  const accessToken = jwt.sign(
    {
      userId: user.id,
      email: user.email,
      role: user.role,
    },
    JWT_SECRET,
    {
      expiresIn: "15m",
    }
  );

  const refreshToken = jwt.sign(
    {
      userId: user.id,
      tokenId: crypto.randomUUID(),
    },
    JWT_REFRESH_SECRET,
    {
      expiresIn: "7d",
    }
  );

  const refreshTokenHash = await bcrypt.hash(refreshToken, 12);

  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7);

  await prisma.refreshToken.create({
    data: {
      userId: user.id,
      tokenHash: refreshTokenHash,
      expiresAt,
    },
  });

  return {
    user: {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    },
    accessToken,
    refreshToken,
  };
};

export const refreshAccessToken = async (refreshToken: string) => {
  const decoded = jwt.verify(refreshToken, JWT_REFRESH_SECRET) as {
    userId: string;
    tokenId: string;
  };

  const storedTokens = await prisma.refreshToken.findMany({
    where: {
      userId: decoded.userId,
      revokedAt: null,
      expiresAt: {
        gt: new Date(),
      },
    },
  });

  let validToken = null;

  for (const token of storedTokens) {
    const isMatch = await bcrypt.compare(refreshToken, token.tokenHash);

    if (isMatch) {
      validToken = token;
      break;
    }
  }

  if (!validToken) {
    throw new Error("Invalid refresh token");
  }

  const user = await prisma.user.findUnique({
    where: { id: decoded.userId },
  });

  if (!user || user.status !== "ACTIVE") {
    throw new Error("User not found or inactive");
  }

  const accessToken = jwt.sign(
    {
      userId: user.id,
      email: user.email,
      role: user.role,
    },
    JWT_SECRET,
    {
      expiresIn: "15m",
    }
  );

  return { accessToken };
};

export const logoutUser = async (refreshToken: string) => {
  const decoded = jwt.verify(refreshToken, JWT_REFRESH_SECRET) as {
    userId: string;
    tokenId: string;
  };

  const storedTokens = await prisma.refreshToken.findMany({
    where: {
      userId: decoded.userId,
      revokedAt: null,
    },
  });

  for (const token of storedTokens) {
    const isMatch = await bcrypt.compare(refreshToken, token.tokenHash);

    if (isMatch) {
      await prisma.refreshToken.update({
        where: { id: token.id },
        data: { revokedAt: new Date() },
      });

      return true;
    }
  }

  throw new Error("Invalid refresh token");
};

export const getCurrentUser = async (userId: string) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      fullName: true,
      email: true,
      role: true,
      status: true,
      preferredCurrency: true,
      createdAt: true,
    },
  });

  if (!user) {
    throw new Error("User not found");
  }

  return user;
};