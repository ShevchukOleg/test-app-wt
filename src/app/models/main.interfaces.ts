import { FormControl } from '@angular/forms';

export interface BaseConfig {
  baseUrl: string;
}

export interface BookDescription {
  id: number | string;
  title: string;
  subtitle: string;
  author: string;
  publishing_house: string;
  language: string;
  description_header: string;
  description_body: string;
  image: string;
  imageLink: string;
  categories: string;
  publication_date: string;
  comments: { userId: number; userName: string; comment: string }[];
  price: number;
  available: boolean;
  buyLink: string;
}

export interface BookDialogData {
  isEditMode: boolean;
  book?: BookDescription;
}

export interface BookForm {
  id: FormControl<string | number | null>;
  title: FormControl<string | null>;
  author: FormControl<string | null>;
  publication_date: FormControl<string | null>;
  publishing_house: FormControl<string | null>;
  language: FormControl<string | null>;
  description_header: FormControl<string | null>;
  description_body: FormControl<string | null>;
  image: FormControl<string | null>;
  categories: FormControl<string | null>;
  price: FormControl<number | null>;
  available: FormControl<boolean | null>;
  buyLink: FormControl<string | null>;
}
