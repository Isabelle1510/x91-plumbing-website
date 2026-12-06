type AvailabilityBannerProps = {
  message: string;
};

export default function AvailabilityBanner({
  message,
}: AvailabilityBannerProps) {
  return <div className="availability-banner">{message}</div>;
}

