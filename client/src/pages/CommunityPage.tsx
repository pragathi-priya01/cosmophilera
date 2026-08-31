import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "../api/axios";
import {
  MessageSquare,
  Heart,
  Send,
  Trash2,
  MessageCircle,
  HeartHandshake,
  Lock,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

interface Comment {
  _id: string;
  user: string;
  userName: string;
  content: string;
  createdAt: string;
}

interface Post {
  _id: string;
  user: {
    _id: string;
    name: string;
    purpose: string;
  };
  userName: string;
  content: string;
  countryContext?: string;
  likes: string[];
  comments: Comment[];
  createdAt: string;
}

const CommunityPage: React.FC = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  // New Post form states
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");

  // Comment input states (mapped by postId)
  const [commentInputs, setCommentInputs] = useState<{ [key: string]: string }>(
    {},
  );
  const [showComments, setShowComments] = useState<{ [key: string]: boolean }>(
    {},
  );

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const res = await axios.get("/posts");
      if (res.data.success) {
        setPosts(res.data.posts);
      }
      setLoading(false);
    } catch (error) {
      console.error("Error fetching posts:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    const storyText = newContent.trim();
    const titleText = newTitle.trim();

    if (!storyText && !titleText) return;

    const fullContent = titleText ? `${titleText}\n\n${storyText}` : storyText;

    try {
      const res = await axios.post("/posts", {
        content: fullContent,
      });

      if (res.data.success) {
        setNewTitle("");
        setNewContent("");
        fetchPosts(); // Refresh feed
      }
    } catch (error) {
      console.error("Error creating post:", error);
    }
  };

  const handleLikePost = async (postId: string) => {
    if (!user) return;

    try {
      const res = await axios.put(`/posts/${postId}/like`);
      if (res.data.success) {
        setPosts((prev) =>
          prev.map((post) =>
            post._id === postId ? { ...post, likes: res.data.likes } : post,
          ),
        );
      }
    } catch (error) {
      console.error("Error liking post:", error);
    }
  };

  const handleAddComment = async (postId: string) => {
    const text = commentInputs[postId];
    if (!text || !text.trim()) return;

    try {
      const res = await axios.post(`/posts/${postId}/comments`, {
        content: text,
      });

      if (res.data.success) {
        setCommentInputs((prev) => ({ ...prev, [postId]: "" }));
        setPosts((prev) =>
          prev.map((post) =>
            post._id === postId
              ? { ...post, comments: res.data.comments }
              : post,
          ),
        );
      }
    } catch (error) {
      console.error("Error adding comment:", error);
    }
  };

  const handleDeletePost = async (postId: string) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    try {
      const res = await axios.delete(`/posts/${postId}`);
      if (res.data.success) {
        setPosts((prev) => prev.filter((post) => post._id !== postId));
      }
    } catch (error) {
      console.error("Error deleting post:", error);
    }
  };

  const toggleCommentsView = (postId: string) => {
    setShowComments((prev) => ({ ...prev, [postId]: !prev[postId] }));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-grow relative">
      <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-accentEmerald/5 rounded-full filter blur-[100px] pointer-events-none"></div>

      {/* Header */}
      <div className="mb-10 space-y-4">
        <div className="flex items-center space-x-2 text-accentGold text-sm font-semibold tracking-wider uppercase">
          <MessageSquare className="h-4 w-4" />
          <span>Cultural Exchange</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-sans">
          Community <span className="text-accentGold">Board</span>
        </h1>
        <p className="text-sm text-gray-400 max-w-xl">
          Share your first cultural misunderstandings abroad, expat tips, travel
          discoveries, or ask advice from fellow explorers.
        </p>
      </div>

      {/* Post Creation Form */}
      {user ? (
        <form
          onSubmit={handleCreatePost}
          className="glass-panel p-5 sm:p-6 rounded-3xl border border-white/5 mb-10 space-y-4 shadow-xl"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-xs sm:text-sm font-bold text-accentGold uppercase tracking-wider">
              Share an Experience
            </h3>
          </div>

          <div>
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Title (optional)"
              className="w-full px-4 py-2.5 bg-darkBg border border-white/10 rounded-2xl text-xs sm:text-sm focus:outline-none focus:border-accentGold text-white placeholder-gray-500 font-medium"
            />
          </div>

          <div>
            <textarea
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              placeholder="Tell your story... (e.g. 'My first dining encounter in Kyoto...')"
              rows={4}
              className="w-full p-4 bg-darkBg border border-white/10 rounded-2xl text-xs sm:text-sm focus:outline-none focus:border-accentGold text-white placeholder-gray-500 resize-none leading-relaxed"
            />
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="submit"
              disabled={!newContent.trim() && !newTitle.trim()}
              className="px-6 py-2.5 bg-gradient-to-r from-accentGold to-accentGold-dark text-darkBg rounded-xl text-xs sm:text-sm font-bold shadow-glow-gold hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:hover:scale-100 cursor-pointer"
            >
              Post to Board
            </button>
          </div>
        </form>
      ) : (
        <div className="glass-panel p-6 rounded-3xl border border-white/5 flex flex-col items-center text-center space-y-4 mb-10 shadow-xl max-w-xl mx-auto">
          <Lock className="h-8 w-8 text-accentGold/60 animate-pulse" />
          <div>
            <h3 className="text-sm font-bold text-white">
              Join the Discussion
            </h3>
            <p className="text-[11px] text-gray-400 mt-1">
              Sign in to share your cultural travel anecdotes and reply to
              posts.
            </p>
          </div>
          <Link
            to="/login"
            className="bg-accentGold text-darkBg px-5 py-2.5 rounded-xl text-xs font-bold shadow-glow-gold"
          >
            Authenticate Profile
          </Link>
        </div>
      )}

      {/* Feed List */}
      {loading ? (
        <div className="space-y-6">
          {[1, 2].map((i) => (
            <div
              key={i}
              className="glass-panel p-5 rounded-2xl border border-white/5 space-y-4"
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full shimmer"></div>
                <div className="space-y-2 w-1/3">
                  <div className="h-3 rounded shimmer"></div>
                  <div className="h-2 rounded shimmer"></div>
                </div>
              </div>
              <div className="h-10 rounded shimmer w-full"></div>
            </div>
          ))}
        </div>
      ) : posts.length === 0 ? (
        <div className="text-center py-20 glass-panel rounded-3xl border border-white/5 space-y-4 max-w-xl mx-auto">
          <HeartHandshake className="h-10 w-10 text-gray-600 mx-auto" />
          <h3 className="text-sm font-bold text-white">Feed is empty</h3>
          <p className="text-xs text-gray-400">
            Be the first to share an interesting cultural anecdote!
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {posts.map((post) => {
            const hasLiked = user && post.likes.includes(user._id);
            const isOwner =
              user &&
              post.user &&
              (post.user._id === user._id || (post.user as any) === user._id);
            const commentsOpen = showComments[post._id];

            return (
              <motion.div
                key={post._id}
                layout
                className="glass-panel p-5 rounded-3xl border border-white/5 shadow-lg space-y-4 relative overflow-hidden"
              >
                {/* Upper User Metadata */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-accentGold/10 border border-accentGold/20 text-accentGold font-bold text-xs flex items-center justify-center">
                      {post.userName?.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white flex items-center space-x-1.5">
                        <span>{post.userName}</span>
                        {post.user?.purpose && (
                          <span className="text-[9px] text-gray-500 font-semibold uppercase px-1.5 py-0.2 bg-white/5 rounded">
                            {post.user.purpose}
                          </span>
                        )}
                      </h4>
                      <p className="text-[9px] text-gray-500">
                        {new Date(post.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  {/* Context Badge / Actions */}
                  <div className="flex items-center space-x-2">
                    {post.countryContext && post.countryContext !== "General" && (
                      <span className="text-[9px] uppercase font-bold text-accentGold tracking-wider px-2 py-0.5 bg-accentGold/10 rounded border border-accentGold/20">
                        {post.countryContext}
                      </span>
                    )}
                    {isOwner && (
                      <button
                        onClick={() => handleDeletePost(post._id)}
                        className="p-1.5 text-gray-500 hover:text-red-400 rounded-lg hover:bg-red-500/10 transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Content */}
                {(() => {
                  const parts = post.content.split("\n\n");
                  if (parts.length > 1) {
                    return (
                      <div className="space-y-1.5">
                        <h3 className="text-sm font-bold text-white leading-snug">
                          {parts[0]}
                        </h3>
                        <p className="text-xs leading-relaxed text-gray-300 font-light whitespace-pre-line">
                          {parts.slice(1).join("\n\n")}
                        </p>
                      </div>
                    );
                  }
                  return (
                    <p className="text-xs leading-relaxed text-gray-300 font-light whitespace-pre-line">
                      {post.content}
                    </p>
                  );
                })()}

                {/* Engagement Bar */}
                <div className="flex items-center space-x-4 pt-2 border-t border-white/5 text-[11px] font-semibold text-gray-400">
                  <button
                    onClick={() => handleLikePost(post._id)}
                    className={`flex items-center space-x-1.5 hover:text-red-400 transition-colors ${
                      hasLiked ? "text-red-400" : ""
                    }`}
                  >
                    <Heart
                      className={`h-4 w-4 ${hasLiked ? "fill-current" : ""}`}
                    />
                    <span>{post.likes.length} Likes</span>
                  </button>

                  <button
                    onClick={() => toggleCommentsView(post._id)}
                    className="flex items-center space-x-1.5 hover:text-accentGold transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{post.comments.length} Comments</span>
                  </button>
                </div>

                {/* Comments Accordion */}
                {commentsOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="space-y-4 pt-4 border-t border-white/5"
                  >
                    {/* Previous comments list */}
                    {post.comments.length > 0 && (
                      <div className="space-y-3 max-h-48 overflow-y-auto pr-2">
                        {post.comments.map((comment) => (
                          <div
                            key={comment._id}
                            className="bg-white/5 border border-white/5 p-3 rounded-2xl space-y-1 text-xs"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-white">
                                {comment.userName}
                              </span>
                              <span className="text-[9px] text-gray-500">
                                {new Date(
                                  comment.createdAt,
                                ).toLocaleDateString()}
                              </span>
                            </div>
                            <p className="text-gray-300 font-light leading-normal">
                              {comment.content}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Write comment */}
                    {user ? (
                      <div className="flex items-center space-x-2">
                        <input
                          type="text"
                          value={commentInputs[post._id] || ""}
                          onChange={(e) =>
                            setCommentInputs((prev) => ({
                              ...prev,
                              [post._id]: e.target.value,
                            }))
                          }
                          placeholder="Write a reply..."
                          className="flex-grow px-3.5 py-2.5 bg-darkBg border border-white/10 rounded-xl text-xs focus:outline-none focus:border-accentGold text-white"
                        />
                        <button
                          onClick={() => handleAddComment(post._id)}
                          disabled={!(commentInputs[post._id] || "").trim()}
                          className="p-2.5 bg-accentGold disabled:opacity-50 text-darkBg rounded-xl flex items-center justify-center shrink-0 cursor-pointer"
                        >
                          <Send className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <p className="text-[10px] text-gray-500 italic text-center">
                        Authenticate profile to join the conversation.
                      </p>
                    )}
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CommunityPage;
