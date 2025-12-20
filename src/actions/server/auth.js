"use server";

import { dbConnect } from "@/lib/dbConnect";
import bcrypt from "bcryptjs";
export const postUser = async (payload) => {
  const isExist = await dbConnect("users").findOne({ email: payload.email });
  if (isExist) {
    return {
      success: false,
      message: "user already exist",
    };
  }
  const hasPassword = await bcrypt.hash(payload.password, 10);
  const newUser = {
    ...payload,
    createdAt: new Date().toISOString(),
    role: "user",
    password: hasPassword,
  };
  console.log(newUser);
  const result = await dbConnect("users").insertOne(newUser);
  if (result.acknowledged) {
    return {
      success: true,
      message: `user created with ${result.insertedId.toString()}`,
    };
  }else{
    return {
      success: false,
      message: 'something went wrong, try again',
    };
  }
};
