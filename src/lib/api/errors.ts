export class AppError extends Error {
  constructor(
    message: string,
    public status?: number,
    public code?: string,
    public fieldErrors?: Record<string, string[]>,
  ) {
    super(message);
  }
}

export function userMessage(error: unknown) {
  if (error instanceof AppError) return error.message;
  return 'İşlem tamamlanamadı. Lütfen tekrar deneyin.';
}
