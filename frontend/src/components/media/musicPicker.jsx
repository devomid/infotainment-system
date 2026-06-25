import usePlayerStore from "../../store/usePlayerStore";

export default function MusicPicker() {
    const setPlaylist =
        usePlayerStore((s) => s.setPlaylist);

    const handleFiles = (e) => {
        const files = Array.from(e.target.files);

        const tracks = files.map((file, index) => ({
            id: index,
            title: file.name,
            src: URL.createObjectURL(file),
        }));

        setPlaylist(tracks);
    };

    return (
        <input
            type="file"
            multiple
            accept="audio/*"
            onChange={handleFiles}
        />
    );
}