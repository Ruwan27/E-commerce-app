export const textLimit = (title: string, limit: number): string => {
  if (title.length <= limit) {
    return title;
  } else {
    return title.slice(0, limit) + "...";
  }
};
