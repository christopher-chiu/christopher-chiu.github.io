export interface ArtPiece {
  /** Path under public/, e.g. '/art/sketch-01.jpg' */
  src: string
  title: string
  year?: string
  medium?: string
}

// Drop image files into public/art/ and list them here.
export const artPieces: ArtPiece[] = []
