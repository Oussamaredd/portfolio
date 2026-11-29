import { Icon } from "./Icons";
import ProfileAvatar from "./ProfileAvatar";

export function SocialLinks({ profile, label }) {
  return (
    <ul className="social-links" aria-label={label}>
      {profile.socialLinks.map((link) => (
        <li key={link.label}>
          <a href={link.href} target="_blank" rel="noreferrer" aria-label={link.label}>
            <Icon name={link.icon} className="icon" />
            <span>{link.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function ProfileIntro({ profile, onContact }) {
  return (
    <div className="profile-intro">
      <div className="profile-identity">
        <ProfileAvatar profile={profile} />
        <div>
          <h1 id="profile-name" tabIndex={-1}>
            {profile.name}
          </h1>
          <p className="profile-role">{profile.role}</p>
        </div>
      </div>
      <p className="profile-location">
        <Icon name="location" className="icon" />
        {profile.location}
      </p>
      <div className="profile-actions">
        <a className="button button-primary" href={profile.cvHref} target="_blank" rel="noreferrer">
          <Icon name="resume" className="icon" />
          {profile.cvLabel}
        </a>
        <button
          className="button button-secondary"
          type="button"
          aria-haspopup="dialog"
          onClick={onContact}
        >
          <Icon name="email" className="icon" />
          {profile.emailLabel}
        </button>
      </div>
    </div>
  );
}
