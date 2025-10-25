const calculateRating = (reviews = []) => {
  if (!Array.isArray(reviews) || reviews.length === 0) return 0;

  const total = reviews.reduce((sum, review) => sum + (review.rating || 0), 0);
  const average = total / reviews.length;

  return Number(average.toFixed(1));
};

export default calculateRating;
