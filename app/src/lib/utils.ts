import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function withBaseUrl(assetPath: string) {
  const baseUrl = import.meta.env.BASE_URL || '/'
  if (!assetPath) return assetPath
  if (/^(https?:)?\/\//.test(assetPath) || assetPath.startsWith('data:')) return assetPath

  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`
  if (assetPath.startsWith(normalizedBase)) return assetPath

  const normalizedAsset = assetPath.startsWith('/') ? assetPath.slice(1) : assetPath
  return `${normalizedBase}${normalizedAsset}`
}
