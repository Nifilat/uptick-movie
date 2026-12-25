import { useEffect, useState } from "react";

const STORAGE_KEY = "celestial-my-list";

// Movies and shows are numbered separately, so an id alone can match both
const isSame = (a, b) => a.id === b.id && a.media_type === b.media_type;

const readList = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

const useMyList = () => {
  const [myList, setMyList] = useState(readList);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(myList));
    } catch {
      // Storage can be full or blocked; the list still works until the page closes
    }
  }, [myList]);

  const isInMyList = (item) => myList.some((saved) => isSame(saved, item));

  const toggleMyList = (item) =>
    setMyList((list) =>
      list.some((saved) => isSame(saved, item))
        ? list.filter((saved) => !isSame(saved, item))
        : [item, ...list]
    );

  return { myList, isInMyList, toggleMyList };
};

export default useMyList;
