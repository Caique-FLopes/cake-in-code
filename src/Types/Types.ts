export interface ImageItem {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  caption?: string;
}

export interface IArticleTrajectory {
  titulo: string;
  subtitulo: string;
  descricao: string;
  imagens: ImageItem[];
  empresa: string;
  tipo: 'mobile' | 'web' | 'fullstack';
}
