import doctor640 from "@/assets/clinic-doctor-640.webp";
import doctor1200 from "@/assets/clinic-doctor-1200.webp";
import exterior640 from "@/assets/clinic-exterior-640.webp";
import exterior1200 from "@/assets/clinic-exterior-1200.webp";
import interior640 from "@/assets/clinic-interior-640.webp";
import interior1200 from "@/assets/clinic-interior-1200.webp";
import room640 from "@/assets/consultation-room-640.webp";
import room1200 from "@/assets/consultation-room-1200.webp";

function photo(small: string, large: string, width: number, height: number) {
  return {
    small,
    large,
    srcSet: `${small} 640w, ${large} 1200w`,
    width,
    height,
  };
}

export const photos = {
  doctor: photo(doctor640, doctor1200, 1200, 900),
  exterior: photo(exterior640, exterior1200, 1200, 900),
  interior: photo(interior640, interior1200, 1200, 650),
  room: photo(room640, room1200, 1200, 900),
};
