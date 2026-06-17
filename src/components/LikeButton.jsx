import { useLike } from '../Hooks/useLike';

export default function LikeButton() {
  const { liked, count, toggleLike } = useLike();

  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        alignItems: "center",
        marginTop: "10px",
      }}
    >
      <div
        style={{
          width: "50px",
          height: "50px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          cursor: "pointer",
          borderRadius: "50%",
          background: liked ? "#f70000" : "#fff",
          color: liked ? "#fff" : "#f70000",
          fontSize: "24px",
          border: "1px solid #f70000",
          transition: "0.3s",
        }}
        onClick={toggleLike}
      >
        ♥
      </div>

      <p>{count} Likes</p>
    </div>
  );
}