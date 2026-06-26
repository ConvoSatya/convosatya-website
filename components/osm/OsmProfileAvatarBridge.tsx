"use client";

import { useEffect } from "react";

export default function OsmProfileAvatarBridge({
  userAvatarUrl,
  userUsername,
}: {
  userAvatarUrl: string;
  userUsername: string;
}) {
  useEffect(() => {
    const avatarUrl = userAvatarUrl.trim();
    const normalizedUsername = normalizeUsername(userUsername);

    if (!avatarUrl || !normalizedUsername) {
      return;
    }

    function applyUserCommentAvatars() {
      const commentCards = document.querySelectorAll<HTMLElement>(
        ".osm-scope .comment-card"
      );

      commentCards.forEach((card) => {
        const usernameElement = card.querySelector<HTMLElement>(
          ".comment-header .username"
        );
        const commentUsername = normalizeUsername(
          usernameElement?.textContent ?? ""
        );

        if (commentUsername !== normalizedUsername) {
          return;
        }

        card.classList.add("has-profile-avatar");
        card.dataset.profileAvatarUrl = avatarUrl;

        const existingAvatar = card.querySelector<HTMLImageElement>(
          ".osm-profile-comment-avatar"
        );

        if (existingAvatar) {
          if (existingAvatar.src !== avatarUrl) {
            existingAvatar.src = avatarUrl;
          }
          return;
        }

        const image = document.createElement("img");
        image.className = "osm-profile-comment-avatar";
        image.src = avatarUrl;
        image.alt = "";
        image.setAttribute("aria-hidden", "true");
        card.prepend(image);
      });
    }

    applyUserCommentAvatars();

    const root = document.querySelector(".osm-scope") ?? document.body;
    const observer = new MutationObserver(() => applyUserCommentAvatars());
    observer.observe(root, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, [userAvatarUrl, userUsername]);

  if (!userAvatarUrl.trim()) {
    return null;
  }

  return (
    <style>{`
      .osm-scope .comment-card.has-profile-avatar {
        display: grid;
        grid-template-columns: 38px minmax(0, 1fr);
        column-gap: 10px;
        align-items: start;
      }

      .osm-scope .comment-card.has-profile-avatar .osm-profile-comment-avatar {
        grid-column: 1;
        grid-row: 1 / span 3;
        width: 34px;
        height: 34px;
        border-radius: 999px;
        object-fit: cover;
        border: 1px solid rgba(255, 255, 255, 0.75);
        box-shadow: 0 6px 14px rgba(120, 72, 60, 0.16);
      }

      .osm-scope .comment-card.has-profile-avatar .comment-header,
      .osm-scope .comment-card.has-profile-avatar .comment-body,
      .osm-scope .comment-card.has-profile-avatar .comment-reply-button {
        grid-column: 2;
      }
    `}</style>
  );
}

function normalizeUsername(value: string) {
  return value.trim().replace(/^@+/, "").toLowerCase();
}
