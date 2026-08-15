import type { Cat } from '../../../app/types';

export interface CatSectionProps {
  title: string;
  icon: string;
  cats: Cat[];
  onRemove: (cat: Cat) => void;
  onCatClick?: (cat: Cat) => void;
  onPublishCat?: (cat: Cat) => void;
  onUnpublishCat?: (cat: Cat) => void;
  onAddUserAdded?: (cat: Cat) => void;
}