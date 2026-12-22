declare module 'subset-font' {
  interface SubsetFontOptions {
    targetFormat?: 'woff' | 'woff2' | 'sfnt'
  }

  export default function subsetFont(
    buffer: Uint8Array,
    text: string,
    options?: SubsetFontOptions
  ): Promise<Buffer>
}
