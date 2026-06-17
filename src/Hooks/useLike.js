import { useState } from "react";

export const useLike = () => {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(0);

  const toggleLike = () => {
    setLiked(!liked);

    if (!liked) {
      setCount(count + 1);
    } else {
      setCount(count - 1);
    }
  };

  return { liked, count, toggleLike };
};

