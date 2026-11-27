export function firstParam(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value) ?? '';
}

export function safeCallbackUrl(value: unknown): string {
  if (typeof value !== 'string' || !/^\/(?![\/\\])/.test(value) || /[\\\u0000-\u001f\u007f]/.test(value)) {
    return '/my-posts';
  }
  return value;
}
