/** Textos internos dos componentes. Passe um objeto parcial ao `SonidoProvider` para traduzir. */
export interface SonidoMessages {
  close: string;
  clear: string;
  increment: string;
  decrement: string;
  previousMonth: string;
  nextMonth: string;
  chooseDate: string;
  noResults: string;
  dropFiles: string;
  browseFiles: string;
  removeFile: (name: string) => string;
  fileTooLarge: (name: string, max: string) => string;
  copy: string;
  copied: string;
  invalid: (what: string) => string;
}

export const ptBR: SonidoMessages = {
  close: "Fechar",
  clear: "Limpar",
  increment: "Aumentar",
  decrement: "Diminuir",
  previousMonth: "Mês anterior",
  nextMonth: "Próximo mês",
  chooseDate: "Escolher data",
  noResults: "Nada encontrado",
  dropFiles: "Arraste arquivos aqui",
  browseFiles: "ou clique para escolher",
  removeFile: (n) => `Remover ${n}`,
  fileTooLarge: (n, m) => `${n} passa de ${m}`,
  copy: "Copiar",
  copied: "Copiado",
  invalid: (w) => `${w} inválido`,
};

export const en: SonidoMessages = {
  close: "Close",
  clear: "Clear",
  increment: "Increase",
  decrement: "Decrease",
  previousMonth: "Previous month",
  nextMonth: "Next month",
  chooseDate: "Choose date",
  noResults: "No results",
  dropFiles: "Drop files here",
  browseFiles: "or click to browse",
  removeFile: (n) => `Remove ${n}`,
  fileTooLarge: (n, m) => `${n} is larger than ${m}`,
  copy: "Copy",
  copied: "Copied",
  invalid: (w) => `Invalid ${w}`,
};

export const es: SonidoMessages = {
  close: "Cerrar",
  clear: "Borrar",
  increment: "Aumentar",
  decrement: "Disminuir",
  previousMonth: "Mes anterior",
  nextMonth: "Mes siguiente",
  chooseDate: "Elegir fecha",
  noResults: "Sin resultados",
  dropFiles: "Arrastra archivos aquí",
  browseFiles: "o haz clic para elegir",
  removeFile: (n) => `Quitar ${n}`,
  fileTooLarge: (n, m) => `${n} supera ${m}`,
  copy: "Copiar",
  copied: "Copiado",
  invalid: (w) => `${w} no válido`,
};
