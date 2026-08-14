import {
  createContext,
  useContext,
  useState,
  useMemo,
  useCallback,
  useEffect,
} from "react";
import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { INITIAL_CATS } from "../../features/cat-catalog/catGenerator.ts";
import { INITIAL_FILTERS } from "../../features/shelter-form/filters.ts";
import type { ShelterFilters, Cat } from "../types.ts";
import { useCatListHandlers, getFromStorage } from "../../features/cat-catalog/useCatListHandlers.ts";
import type { CatListHandlers } from "../../features/cat-catalog/useCatListHandlers.ts";

interface CatContextValue {
  filters: ShelterFilters;
  selectedCat: Cat | null;
  likedCats: Cat[];
  catsForMeeting: Cat[];
  catsForBreeding: Cat[];
  userAddedCats: Cat[];
  allCats: Cat[];

  likedHandlers: CatListHandlers;
  meetingHandlers: CatListHandlers;
  breedingHandlers: CatListHandlers;
  userAddedHandlers: CatListHandlers;

  setFilters: (filters: ShelterFilters) => void;
  handleCatClick: (cat: Cat) => void;
  handleCloseDetail: () => void;
  handlePublishCat: (cat: Cat) => void;
  handleUnpublishCat: (cat: Cat) => void;
  handleToggleLike: (cat: Cat) => void;
}

const CatContext = createContext<CatContextValue | undefined>(undefined);

export function CatProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<ShelterFilters>(INITIAL_FILTERS);
  const [selectedCat, setSelectedCat] = useState<Cat | null>(null);
  const [likedCats, setLikedCats] = useState<Cat[]>([]);
  const [catsForMeeting, setCatsForMeeting] = useState<Cat[]>([]);
  const [catsForBreeding, setCatsForBreeding] = useState<Cat[]>([]);
  const [userAddedCats, setUserAddedCats] = useState<Cat[]>(() =>
    getFromStorage<Cat[]>("usersCats", []),
  );

  const location = useLocation();

  useEffect(() => {
    localStorage.setItem("usersCats", JSON.stringify(userAddedCats));
  }, [userAddedCats]);


  useEffect(() => {
    setFilters(INITIAL_FILTERS);
    setSelectedCat(null);
  }, [location.pathname]);

  const [allCats, setAllCats] = useState<Cat[]>(() => [
    ...getFromStorage<Cat[]>("usersCats", []),
    ...INITIAL_CATS,
  ]);

  const likedHandlers = useCatListHandlers(setLikedCats);
  const meetingHandlers = useCatListHandlers(setCatsForMeeting);
  const breedingHandlers = useCatListHandlers(setCatsForBreeding);
  const userAddedHandlers = useCatListHandlers(setUserAddedCats);

  const handleCatClick = useCallback((cat: Cat) => {
    setSelectedCat(cat);
  }, []);

  const handleCloseDetail = useCallback(() => {
    setSelectedCat(null);
  }, []);

  const handlePublishCat = useCallback((cat: Cat) => {
    setAllCats((prev) => {
      if (prev.some((existingCat) => existingCat.id === cat.id)) {
        return prev;
      }
      return [cat, ...prev];
    });
  }, []);

  const handleUnpublishCat = useCallback((cat: Cat) => {
    setAllCats((prev) => prev.filter((c) => c.id !== cat.id));
  }, []);

  const handleToggleLike = useCallback(
    (cat: Cat) => {
      const isLiked = likedCats.some((c) => c.id === cat.id);
      if (isLiked) {
        likedHandlers.remove(cat);
      } else {
        likedHandlers.add(cat);
      }
    },
    [likedCats, likedHandlers],
  );

  const value = useMemo(
    () => ({
      filters,
      selectedCat,
      likedCats,
      catsForMeeting,
      catsForBreeding,
      userAddedCats,
      allCats,
      likedHandlers,
      meetingHandlers,
      breedingHandlers,
      userAddedHandlers,
      setFilters,
      handleCatClick,
      handleCloseDetail,
      handlePublishCat,
      handleUnpublishCat,
      handleToggleLike,
    }),
    [
      filters,
      selectedCat,
      likedCats,
      catsForMeeting,
      catsForBreeding,
      userAddedCats,
      allCats,
      likedHandlers,
      meetingHandlers,
      breedingHandlers,
      userAddedHandlers,
      handleCatClick,
      handleCloseDetail,
      handlePublishCat,
      handleUnpublishCat,
      handleToggleLike,
    ],
  );

  return <CatContext.Provider value={value}>{children}</CatContext.Provider>;
}

export function useCatContext() {
  const context = useContext(CatContext);
  if (!context) {
    throw new Error("useCatContext must be used within CatProvider");
  }
  return context;
}