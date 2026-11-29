export default function ProfileAvatar({ profile }) {
  return (
    <img
      alt={profile.name}
      className="profile-avatar"
      decoding="async"
      height="400"
      src={profile.imageSrc}
      width="400"
    />
  );
}
