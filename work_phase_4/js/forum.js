// ===== CONFIGURATION =====
const STORAGE_KEYS = {
    posts: "forum_posts",
    reactions: "forum_reactions",
    comments: "forum_comments",
    userId: "forum_user_id",
};

// ===== SELECTORS =====
const myPostsContainer = document.getElementById("my-posts-container");
const postsContainer = document.getElementById("posts-container");
const searchInput = document.getElementById("search-posts");
const categoryFilter = document.getElementById("filter-category");
const sortFilter = document.getElementById("sort-posts");
const createPostBtn = document.getElementById("createPostBtn");
const createPostModal = document.getElementById("createPostModal");
const viewPostModal = document.getElementById("viewPostModal");
const createPostForm = document.getElementById("createPostForm");
const addCommentForm = document.getElementById("addCommentForm");
const postDetailContainer = document.getElementById("postDetailContainer");
const commentsContainer = document.getElementById("commentsContainer");

// ===== GLOBAL STATE =====
let posts = [];
let reactions = {};
let comments = {};
let currentPostId = null;
let currentUserId = null;

// ===== EMOJI OPTIONS =====
const EMOJI_REACTIONS = [
    { emoji: "👍", label: "Like" },
    { emoji: "❤️", label: "Love" },
    { emoji: "😂", label: "Laugh" },
    { emoji: "🎉", label: "Celebrate" },
    { emoji: "🤔", label: "Thinking" },
    { emoji: "💡", label: "Idea" },
];

// ===== LOCAL STORAGE FUNCTIONS =====
function loadFromStorage(key, defaultValue = []) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
}

function saveToStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// ===== USER ID MANAGEMENT =====
function getUserId() {
    let userId = localStorage.getItem(STORAGE_KEYS.userId);
    if (!userId) {
        userId =
            "user_" +
            Date.now() +
            "_" +
            Math.random().toString(36).substr(2, 9);
        localStorage.setItem(STORAGE_KEYS.userId, userId);
    }
    return userId;
}

// ===== INITIALIZE DATA =====
function initializeData() {
    currentUserId = getUserId();
    posts = loadFromStorage(STORAGE_KEYS.posts, []);
    reactions = loadFromStorage(STORAGE_KEYS.reactions, {});
    comments = loadFromStorage(STORAGE_KEYS.comments, {});

    // Add sample posts if none exist
    if (posts.length === 0) {
        posts = [
            {
                id: generateId(),
                title: "Welcome to the Creator Forum!",
                content:
                    "This is a space for creators to share ideas, ask questions, and support each other. Feel free to introduce yourself and share what you're working on!",
                author: "CreatorLink Team",
                userId: "system",
                category: "general",
                timestamp: Date.now() - 86400000,
                views: 42,
            },
            {
                id: generateId(),
                title: "Tips for Getting Started with Digital Art",
                content:
                    "I've been doing digital art for 5 years and wanted to share some beginner tips. First, don't worry about expensive equipment - start with free software like Krita or GIMP. Practice daily, even if it's just for 15 minutes. Focus on fundamentals like shapes, shading, and perspective. Join online communities for feedback and inspiration. Most importantly, be patient with yourself - improvement takes time!",
                author: "ArtistMia",
                userId: "sample_1",
                category: "art",
                timestamp: Date.now() - 43200000,
                views: 28,
            },
            {
                id: generateId(),
                title: "Looking for Feedback on My Music Track",
                content:
                    "I just finished producing my first electronic track and would love some constructive feedback from fellow musicians. What do you think about the mix? Any suggestions for improvement?",
                author: "BeatMaker_Sam",
                userId: "sample_2",
                category: "feedback",
                timestamp: Date.now() - 21600000,
                views: 15,
            },
        ];
        saveToStorage(STORAGE_KEYS.posts, posts);
    }
}

// ===== UTILITY FUNCTIONS =====
function generateId() {
    return "post_" + Date.now() + "_" + Math.random().toString(36).substr(2, 9);
}

function formatTimeAgo(timestamp) {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);

    if (seconds < 60) return "Just now";
    if (seconds < 3600) return Math.floor(seconds / 60) + " minutes ago";
    if (seconds < 86400) return Math.floor(seconds / 3600) + " hours ago";
    if (seconds < 2592000) return Math.floor(seconds / 86400) + " days ago";
    return new Date(timestamp).toLocaleDateString();
}

function getCategoryIcon(category) {
    const icons = {
        general: "💬",
        art: "🎨",
        music: "🎵",
        writing: "✍️",
        tech: "💻",
        business: "💼",
        feedback: "🔍",
    };
    return icons[category] || "💬";
}

function getCategoryName(category) {
    const names = {
        general: "General Discussion",
        art: "Art & Design",
        music: "Music & Audio",
        writing: "Writing & Literature",
        tech: "Tech & Tools",
        business: "Business & Marketing",
        feedback: "Feedback & Critique",
    };
    return names[category] || category;
}

function getUserReaction(postId) {
    if (!reactions[postId] || !reactions[postId][currentUserId]) {
        return null;
    }
    return reactions[postId][currentUserId];
}

function getReactionCount(postId, emoji) {
    if (!reactions[postId]) return 0;
    return Object.values(reactions[postId]).filter((r) => r === emoji).length;
}

function getTotalReactions(postId) {
    if (!reactions[postId]) return 0;
    return Object.keys(reactions[postId]).length;
}

function getCommentCount(postId) {
    if (!comments[postId]) return 0;
    return comments[postId].length;
}

// ===== DISPLAY POSTS =====
function displayPosts(postsToDisplay, container, isMyPosts = false) {
    container.innerHTML = "";

    if (postsToDisplay.length === 0) {
        const message = isMyPosts
            ? 'You haven\'t created any posts yet. Click "Create Post" to get started!'
            : "No posts found. Try adjusting your filters or be the first to start a discussion!";
        container.innerHTML = `<p class="no-posts">${message}</p>`;
        return;
    }

    postsToDisplay.forEach((post) => {
        const postCard = document.createElement("article");
        postCard.className = "post-card";
        postCard.setAttribute("role", "article");
        postCard.setAttribute("aria-labelledby", `post-title-${post.id}`);
        postCard.dataset.postId = post.id;

        const categoryIcon = getCategoryIcon(post.category);
        const categoryName = getCategoryName(post.category);
        const totalReactions = getTotalReactions(post.id);
        const commentCount = getCommentCount(post.id);
        const userReaction = getUserReaction(post.id);

        // Create reaction buttons
        const reactionButtons = EMOJI_REACTIONS.map(({ emoji, label }) => {
            const count = getReactionCount(post.id, emoji);
            const isActive = userReaction === emoji;
            return `
                <button class="reaction-btn ${isActive ? "active" : ""}" 
                        data-post-id="${post.id}" 
                        data-emoji="${emoji}"
                        aria-label="${label}${isActive ? " (selected)" : ""}${
                count > 0 ? ` - ${count} reactions` : ""
            }"
                        aria-pressed="${isActive}">
                    ${emoji} ${
                count > 0 ? `<span class="sr-only">${count}</span>${count}` : ""
            }
                </button>
            `;
        }).join("");

        postCard.innerHTML = `
            <div class="post-header">
                <div class="post-meta">
                    <span class="category-badge" aria-label="Category: ${categoryName}">${categoryIcon} ${
            post.category
        }</span>
                    <span class="post-author" aria-label="Author">👤 ${
                        post.author
                    }</span>
                    <time class="post-time" datetime="${new Date(
                        post.timestamp
                    ).toISOString()}" aria-label="Posted">🕐 ${formatTimeAgo(
            post.timestamp
        )}</time>
                </div>
            </div>
            
            <h3 class="post-title" id="post-title-${post.id}">${post.title}</h3>
            <p class="post-content">${post.content.substring(0, 200)}${
            post.content.length > 200 ? "..." : ""
        }</p>
            
            <div class="post-footer">
                <div class="post-stats" aria-label="Post statistics">
                    <span aria-label="${commentCount} comments">💬 ${commentCount} ${
            commentCount === 1 ? "comment" : "comments"
        }</span>
                    <span aria-label="${post.views} views">👁️ ${
            post.views
        } views</span>
                    ${
                        totalReactions > 0
                            ? `<span aria-label="${totalReactions} reactions">❤️ ${totalReactions} reactions</span>`
                            : ""
                    }
                </div>
                
                <div class="post-actions">
                    <div class="reactions-bar" role="group" aria-label="React to this post">
                        ${reactionButtons}
                    </div>
                    <button class="comment-btn" data-post-id="${
                        post.id
                    }" aria-label="View and add comments">
                        💭 Comment
                    </button>
                </div>
            </div>
        `;

        container.appendChild(postCard);
    });

    // Add event listeners
    attachPostEventListeners();
}

// ===== EVENT LISTENERS =====
function attachPostEventListeners() {
    // Reaction buttons
    document.querySelectorAll(".reaction-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const postId = btn.dataset.postId;
            const emoji = btn.dataset.emoji;
            handleReaction(postId, emoji);
        });
    });

    // Comment buttons
    document.querySelectorAll(".comment-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const postId = btn.dataset.postId;
            openPostDetail(postId);
        });
    });

    // Post cards (click to view full post)
    document.querySelectorAll(".post-card").forEach((card) => {
        card.addEventListener("click", (e) => {
            if (
                !e.target.closest(".reaction-btn") &&
                !e.target.closest(".comment-btn")
            ) {
                const postId = card.dataset.postId;
                openPostDetail(postId);
            }
        });

        // Make cards keyboard accessible
        card.setAttribute("tabindex", "0");
        card.addEventListener("keypress", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                const postId = card.dataset.postId;
                openPostDetail(postId);
            }
        });
    });
}

// ===== HANDLE REACTIONS (ONE PER USER) =====
function handleReaction(postId, emoji) {
    if (!reactions[postId]) {
        reactions[postId] = {};
    }

    const currentReaction = reactions[postId][currentUserId];

    // If clicking the same reaction, remove it
    if (currentReaction === emoji) {
        delete reactions[postId][currentUserId];
    } else {
        // Replace previous reaction with new one
        reactions[postId][currentUserId] = emoji;
    }

    saveToStorage(STORAGE_KEYS.reactions, reactions);

    // Update display
    filterAndDisplay();
}

// ===== OPEN POST DETAIL =====
function openPostDetail(postId) {
    const post = posts.find((p) => p.id === postId);
    if (!post) return;

    currentPostId = postId;

    // Increment view count
    post.views++;
    saveToStorage(STORAGE_KEYS.posts, posts);

    // Display post details
    const categoryIcon = getCategoryIcon(post.category);
    const categoryName = getCategoryName(post.category);
    const totalReactions = getTotalReactions(post.id);
    const userReaction = getUserReaction(post.id);

    const reactionButtons = EMOJI_REACTIONS.map(({ emoji, label }) => {
        const count = getReactionCount(post.id, emoji);
        const isActive = userReaction === emoji;
        return `
            <button class="reaction-btn ${isActive ? "active" : ""}" 
                    data-post-id="${post.id}" 
                    data-emoji="${emoji}"
                    aria-label="${label}${isActive ? " (selected)" : ""}${
            count > 0 ? ` - ${count} reactions` : ""
        }"
                    aria-pressed="${isActive}">
                ${emoji} ${
            count > 0 ? `<span class="sr-only">${count}</span>${count}` : ""
        }
            </button>
        `;
    }).join("");

    postDetailContainer.innerHTML = `
        <div class="post-detail">
            <span class="category-badge" aria-label="Category: ${categoryName}">${categoryIcon} ${
        post.category
    }</span>
            <h2 id="view-post-title">${post.title}</h2>
            <div class="post-meta">
                <span aria-label="Author">👤 ${post.author}</span>
                <time datetime="${new Date(
                    post.timestamp
                ).toISOString()}" aria-label="Posted">🕐 ${formatTimeAgo(
        post.timestamp
    )}</time>
                <span aria-label="Views">👁️ ${post.views} views</span>
            </div>
            <p class="post-full-content">${post.content}</p>
            <div class="reactions-bar" role="group" aria-label="React to this post">
                ${reactionButtons}
            </div>
        </div>
    `;

    // Display comments
    displayComments(postId);

    // Show modal
    viewPostModal.style.display = "flex";

    // Focus on modal for accessibility
    viewPostModal.querySelector(".close-btn").focus();

    // Re-attach reaction listeners
    document.querySelectorAll(".reaction-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
            const emoji = btn.dataset.emoji;
            handleReaction(postId, emoji);
            openPostDetail(postId); // Refresh to show updated counts
        });
    });
}

// ===== DISPLAY COMMENTS =====
function displayComments(postId) {
    const postComments = comments[postId] || [];

    if (postComments.length === 0) {
        commentsContainer.innerHTML =
            '<p class="no-comments">No comments yet. Be the first to comment!</p>';
        return;
    }

    commentsContainer.innerHTML = postComments
        .map(
            (comment, index) => `
        <div class="comment" role="article" aria-labelledby="comment-author-${postId}-${index}">
            <div class="comment-header">
                <strong id="comment-author-${postId}-${index}">👤 ${
                comment.author
            }</strong>
                <time class="comment-time" datetime="${new Date(
                    comment.timestamp
                ).toISOString()}">🕐 ${formatTimeAgo(comment.timestamp)}</time>
            </div>
            <p class="comment-content">${comment.content}</p>
        </div>
    `
        )
        .join("");
}

// ===== ADD COMMENT =====
if (addCommentForm) {
    addCommentForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const author = document.getElementById("commentAuthor").value.trim();
        const content = document.getElementById("commentContent").value.trim();

        if (!currentPostId || !author || !content) return;

        if (!comments[currentPostId]) {
            comments[currentPostId] = [];
        }

        comments[currentPostId].push({
            author,
            content,
            timestamp: Date.now(),
        });

        saveToStorage(STORAGE_KEYS.comments, comments);

        // Refresh display
        displayComments(currentPostId);
        filterAndDisplay();
        addCommentForm.reset();

        // Announce success to screen readers
        const message = document.createElement("div");
        message.setAttribute("role", "status");
        message.setAttribute("aria-live", "polite");
        message.className = "sr-only";
        message.textContent = "Comment added successfully";
        document.body.appendChild(message);
        setTimeout(() => message.remove(), 1000);

        alert("✅ Comment added successfully!");
    });
}

// ===== CREATE POST =====
if (createPostForm) {
    createPostForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const title = document.getElementById("postTitle").value.trim();
        const content = document.getElementById("postContent").value.trim();
        const category = document.getElementById("postCategory").value;
        const author = document.getElementById("postAuthor").value.trim();

        const newPost = {
            id: generateId(),
            title,
            content,
            category,
            author,
            userId: currentUserId,
            timestamp: Date.now(),
            views: 0,
        };

        posts.unshift(newPost);
        saveToStorage(STORAGE_KEYS.posts, posts);

        createPostForm.reset();
        createPostModal.style.display = "none";
        filterAndDisplay();

        // Announce success to screen readers
        const message = document.createElement("div");
        message.setAttribute("role", "status");
        message.setAttribute("aria-live", "polite");
        message.className = "sr-only";
        message.textContent = "Post created successfully";
        document.body.appendChild(message);
        setTimeout(() => message.remove(), 1000);

        alert("✅ Post created successfully!");
    });
}

// ===== FILTER AND SORT =====
function filterAndDisplay() {
    const searchValue = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    const sortBy = sortFilter.value;

    // Separate my posts and other posts
    const myPosts = posts.filter((post) => post.userId === currentUserId);
    const otherPosts = posts.filter((post) => post.userId !== currentUserId);

    // Filter function
    const filterPost = (post) => {
        const matchesSearch =
            post.title.toLowerCase().includes(searchValue) ||
            post.content.toLowerCase().includes(searchValue) ||
            post.author.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "all" || post.category === selectedCategory;

        return matchesSearch && matchesCategory;
    };

    let filteredMyPosts = myPosts.filter(filterPost);
    let filteredOtherPosts = otherPosts.filter(filterPost);

    // Sort function
    const sortPosts = (a, b) => {
        if (sortBy === "recent") {
            return b.timestamp - a.timestamp;
        } else if (sortBy === "popular") {
            return getTotalReactions(b.id) - getTotalReactions(a.id);
        } else if (sortBy === "commented") {
            return getCommentCount(b.id) - getCommentCount(a.id);
        }
        return 0;
    };

    filteredMyPosts.sort(sortPosts);
    filteredOtherPosts.sort(sortPosts);

    displayPosts(filteredMyPosts, myPostsContainer, true);
    displayPosts(filteredOtherPosts, postsContainer, false);
}

// ===== MODAL CONTROLS =====
if (createPostBtn && createPostModal) {
    createPostBtn.addEventListener("click", () => {
        createPostModal.style.display = "flex";
        // Focus first input for accessibility
        document.getElementById("postTitle").focus();
    });
}

// Close buttons
document.querySelectorAll(".close-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        createPostModal.style.display = "none";
        viewPostModal.style.display = "none";
    });

    // Keyboard accessibility
    btn.addEventListener("keypress", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            createPostModal.style.display = "none";
            viewPostModal.style.display = "none";
        }
    });
});

// Click outside to close
window.addEventListener("click", (e) => {
    if (e.target === createPostModal) {
        createPostModal.style.display = "none";
    }
    if (e.target === viewPostModal) {
        viewPostModal.style.display = "none";
    }
});

// Escape key to close modals
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        createPostModal.style.display = "none";
        viewPostModal.style.display = "none";
    }
});

// ===== FILTER EVENT LISTENERS =====
if (searchInput) searchInput.addEventListener("input", filterAndDisplay);
if (categoryFilter) categoryFilter.addEventListener("change", filterAndDisplay);
if (sortFilter) sortFilter.addEventListener("change", filterAndDisplay);

// ===== INITIALIZE =====
document.addEventListener("DOMContentLoaded", () => {
    initializeData();
    filterAndDisplay();
});
