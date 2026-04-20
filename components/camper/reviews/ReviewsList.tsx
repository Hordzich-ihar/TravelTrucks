import type { Review } from "@/types/camper";
import { FaStar } from "react-icons/fa";
import css from "./ReviewsList.module.css";

type ReviewsListProps = {
  reviews: Review[];
};

export function ReviewsList({ reviews }: ReviewsListProps) {
  return (
    <section className={css.reviews} aria-labelledby="reviews">
      <h2 id="reviews">Reviews</h2>
      <div className={css.list}>
        {reviews.length === 0 ? (
          <p className={css.empty}>No reviews yet.</p>
        ) : null}
        {reviews.map((review) => (
          <article key={review.id} className={css.review}>
            <div className={css.author}>
              <span>{review.reviewer_name[0]}</span>
              <div>
                <h3>{review.reviewer_name}</h3>
                <div
                  className={css.stars}
                  aria-label={`${review.reviewer_rating} of 5 stars`}
                >
                  {Array.from({ length: 5 }, (_, index) => (
                    <span
                      key={index}
                      className={
                        index < review.reviewer_rating ? css.filled : ""
                      }
                    >
                      <FaStar aria-hidden="true" />
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <p>{review.comment}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
