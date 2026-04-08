export type Animal = {
  id: number;
  name: string;
  category: string;
  description: string;
  imageUrl: string;
};

export type ApiValidationErrorBody = {
  error?: string;
  details?: Record<string, string[] | undefined>;
  formErrors?: string[];
};
