export default function BackgroundVideo() {
  return (
    <video
      autoPlay
      muted
      loop
      playsInline
      id="bg-video"
      title="Abstract background video"
    >
      <source src="/video/video17.mp4" type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  );
}
