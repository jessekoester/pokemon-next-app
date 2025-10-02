export interface Sprites {
  other?: Other;
  versions?: unknown;
  back_shiny: string;
  back_female: null;
  front_shiny: string;
  back_default: string;
  front_female: null;
  front_default: string;
  back_shiny_female: null;
  front_shiny_female: null;
  animated?: Sprites;
}

export interface Other {
  home: Home;
  showdown: Sprites;
}

export interface Home {
  front_shiny: string;
  front_female: null;
  front_default: string;
  front_shiny_female: null;
}

export interface JSONType {
  [key: string]: string
}