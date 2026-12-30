import React from "react";
import { FREELANCER_PROFILE, freelancerReviews } from "../data/clientReviews";
import "./FreelancerReviews.css";

/** Word-for-word Freelancer reviews, each shown with the project it was left on. */
export default function FreelancerReviews({ ids }) {
  return (
    <>
      <ul className="flr">
        {ids.map((id) => {
          const r = freelancerReviews[id];
          return (
            <li key={id}>
              <figure>
                <blockquote>{r.quote}</blockquote>
                <figcaption>
                  <strong>{r.name}, {r.country}</strong>
                  <span>5.0 out of 5 for “{r.project}”</span>
                </figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
      <p className="flr__source">
        Our Freelancer profile showed 5.0 from 43 reviews in December 2026.{" "}
        <a href={FREELANCER_PROFILE} target="_blank" rel="noopener noreferrer">Read them on Freelancer</a>.
      </p>
    </>
  );
}
