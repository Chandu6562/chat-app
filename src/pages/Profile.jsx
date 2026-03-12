import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Camera, Save, User, Mail, FileText } from "lucide-react";

const getInitials = (name) => {
  if (!name) return "";
  const parts = name.split(" ");
  return parts.map((p) => p[0]).join("").toUpperCase();
};

const Profile = () => {
  const navigate = useNavigate();

  // Temporary state (will later come from Firebase)
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [bio, setBio] = useState("Hey there! I'm using Chatly 👋");
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-4 py-8 bg-background">
      <div className="w-full max-w-lg">
        {/* Back button */}
        <button
          onClick={() => navigate("/chat")}
          className="flex items-center gap-2 mb-6 transition-colors text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm font-medium">Back to chats</span>
        </button>

        <div className="overflow-hidden border shadow-lg bg-card rounded-2xl border-border">
          {/* Profile header */}
          <div className="flex flex-col items-center px-8 py-10 bg-primary/10">
            <div className="relative">
              <div className="flex items-center justify-center w-24 h-24 text-2xl font-bold border-4 rounded-full shadow-md bg-primary/20 text-primary border-card">
                {getInitials(username)}
              </div>
              <button className="absolute bottom-0 right-0 flex items-center justify-center w-8 h-8 transition-colors rounded-full shadow-md bg-primary text-primary-foreground hover:bg-primary/90">
                <Camera className="w-4 h-4" />
              </button>
            </div>

            <h2 className="mt-4 text-xl font-bold text-foreground">{username}</h2>
            <p className="text-sm text-muted-foreground">{email}</p>
          </div>

          {/* Profile form */}
          <form onSubmit={handleSave} className="p-8 space-y-5">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Username
              </label>
              <div className="relative">
                <User className="absolute w-4 h-4 -translate-y-1/2 left-3 top-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Your username"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-muted text-foreground placeholder:text-muted-foreground text-sm outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute w-4 h-4 -translate-y-1/2 left-3 top-1/2 text-muted-foreground" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-muted text-foreground placeholder:text-muted-foreground text-sm outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Bio / About
              </label>
              <div className="relative">
                <FileText className="absolute w-4 h-4 left-3 top-3 text-muted-foreground" />
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Tell us about yourself..."
                  rows={3}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-muted text-foreground placeholder:text-muted-foreground text-sm outline-none focus:ring-2 focus:ring-primary/30 transition-all resize-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-all flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" />
              {saved ? "Saved!" : "Save Profile"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;