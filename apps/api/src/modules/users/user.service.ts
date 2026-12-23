import { prisma } from "../../config/database.js";

interface CreateUserInput {
  githubId: string;
  username: string;
  email?: string;
  avatarUrl?: string;
}

export const createUser = async (data: CreateUserInput) => {
  return await prisma.user.create({
    data: {
      githubId: data.githubId,
      username: data.username,
      email: data.email,
      avatarUrl: data.avatarUrl
    }
  });
};

export const getAllUsers = async () => {
  return await prisma.user.findMany({
    orderBy: {
      createdAt: "desc"
    }
  });
};

export const getUserById = async (id: string) => {
  return await prisma.user.findUnique({
    where: { id }
  });
};

export const updateUser = async (
  id: string,
  data: Partial<CreateUserInput>
) => {
  return await prisma.user.update({
    where: { id },
    data
  });
};

export const deleteUser = async (id: string) => {
  return await prisma.user.delete({
    where: { id }
  });
};