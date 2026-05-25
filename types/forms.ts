export type FormStatus = {
  type: "idle" | "success" | "error";
  message: string;
};

export const idleFormStatus: FormStatus = {
  type: "idle",
  message: "",
};
