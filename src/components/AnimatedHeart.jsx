import { Heart } from "lucide-react";

export default function AnimatedHeart({ filled, size = 18 }) {
  return (
    <span className={`animated-heart${filled ? " is-filled" : ""}`} aria-hidden="true">
      <Heart size={size} />
      <span className="heart-fill">
        <Heart size={size} fill="currentColor" />
      </span>
    </span>
  );
}
