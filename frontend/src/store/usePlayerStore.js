import { create } from "zustand";
import audio from "../services/playerEngine";

const STORAGE_KEY = "music-library";

const usePlayerStore = create((set, get) => ({
    playlist: [],
    tree: {},
    grouped: {},        // ✅ FIXED: always defined
    flatMap: [],

    currentTrack: null,
    currentIndex: -1,

    isPlaying: false,
    duration: 0,
    currentTime: 0,

    mediaScreen: "player",
    setMediaScreen: (screen) => set({ mediaScreen: screen }),

    layoutMode: "full",
    setLayoutMode: (mode) => set({ layoutMode: mode }),

    // ----------------------------
    // STORAGE
    // ----------------------------
    loadLibrary: () => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (!saved) return;

        const parsed = JSON.parse(saved);

        set({
            playlist: parsed.playlist || [],
            tree: parsed.tree || {},
            grouped: parsed.grouped || {},
            flatMap: parsed.flatMap || [],
        });
    },

    persist: () => {
        const { playlist, tree, grouped, flatMap } = get();

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({ playlist, tree, grouped, flatMap })
        );
    },

    // ----------------------------
    // TREE BUILDER
    // ----------------------------
    buildTree: (files) => {
        const root = {};

        const insert = (parts, track, node) => {
            const part = parts[0];

            if (parts.length === 1) {
                if (!node.files) node.files = [];
                node.files.push(track);
                return;
            }

            if (!node.folders) node.folders = {};
            if (!node.folders[part]) node.folders[part] = {};

            insert(parts.slice(1), track, node.folders[part]);
        };

        files.forEach((file) => {
            const track = {
                id: crypto.randomUUID(),
                title: file.name.replace(/\.[^/.]+$/, ""),
                src: URL.createObjectURL(file),
                path: file.webkitRelativePath || file.name,
            };

            insert(track.path.split("/"), track, root);
        });

        return root;
    },

    // ----------------------------
    // GROUPED BUILDER (SINGLE SOURCE OF TRUTH)
    // ----------------------------
    buildGrouped: (tree) => {
        const out = {};

        const walk = (node, path = "") => {
            if (node.files) {
                const key = path || "Root";
                out[key] = [...(out[key] || []), ...node.files];
            }

            if (node.folders) {
                for (const k in node.folders) {
                    walk(
                        node.folders[k],
                        path ? `${path}/${k}` : k
                    );
                }
            }
        };

        walk(tree);
        return out;
    },

    // ----------------------------
    // SET PLAYLIST (FIXED)
    // ----------------------------
    setPlaylist: (files) => {
        const safeFiles = Array.from(files || []).filter(
            (f) => f && f.type?.startsWith("audio")
        );

        const newTree = get().buildTree(safeFiles);
        const mergedTree = mergeTrees(get().tree, newTree);

        const grouped = get().buildGrouped(mergedTree);

        const flatten = (node, arr = []) => {
            if (node.files) arr.push(...node.files);
            if (node.folders) {
                Object.values(node.folders).forEach((f) =>
                    flatten(f, arr)
                );
            }
            return arr;
        };

        const flat = flatten(newTree);

        set((state) => ({
            tree: mergedTree,
            grouped, // ✅ single source of truth
            playlist: [...state.playlist, ...flat],
            flatMap: [...state.flatMap, ...flat],
        }));

        get().persist();
    },

    // ----------------------------
    // PLAY TRACK
    // ----------------------------
    playTrack: (track) => {
        const { flatMap } = get();
        const index = flatMap.findIndex((t) => t.id === track.id);

        audio.src = track.src;
        audio.play();

        set({
            currentTrack: track,
            currentIndex: index,
            isPlaying: true,
        });
    },

    togglePlay: () => {
        if (audio.paused) {
            audio.play();
            set({ isPlaying: true });
        } else {
            audio.pause();
            set({ isPlaying: false });
        }
    },

    seek: (time) => {
        audio.currentTime = time;
        set({ currentTime: time });
    },

    // ----------------------------
    // NEXT / PREV
    // ----------------------------
    nextTrack: () => {
        const { flatMap, currentIndex } = get();
        const next = flatMap[currentIndex + 1];
        if (next) get().playTrack(next);
    },

    prevTrack: () => {
        const { flatMap, currentIndex } = get();
        const prev = flatMap[currentIndex - 1];
        if (prev) get().playTrack(prev);
    },
}));

// ----------------------------
// TREE MERGE (SAFE)
// ----------------------------
function mergeTrees(oldTree, newTree) {
    const result = { ...oldTree };

    for (const key in newTree) {
        if (!result[key]) {
            result[key] = newTree[key];
        } else {
            result[key] = {
                ...result[key],
                folders: mergeTrees(
                    result[key].folders || {},
                    newTree[key].folders || {}
                ),
                files: [
                    ...(result[key].files || []),
                    ...(newTree[key].files || []),
                ],
            };
        }
    }

    return result;
}

// ----------------------------
// AUDIO EVENTS (FIXED)
// ----------------------------

// duration (robust)
const updateDuration = () => {
    const d = audio.duration;
    if (isFinite(d) && d > 0) {
        usePlayerStore.setState({ duration: d });
    }
};

audio.addEventListener("loadedmetadata", updateDuration);
audio.addEventListener("durationchange", updateDuration);
audio.addEventListener("canplay", updateDuration);
audio.addEventListener("loadeddata", updateDuration);

// time (smooth)
let lastUpdate = 0;

audio.addEventListener("timeupdate", () => {
    const now = performance.now();
    if (now - lastUpdate < 100) return;
    lastUpdate = now;

    usePlayerStore.setState({
        currentTime: audio.currentTime,
    });
});

// auto next
audio.addEventListener("ended", () => {
    usePlayerStore.getState().nextTrack();
});

export default usePlayerStore;