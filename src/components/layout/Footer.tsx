import { ExternalLink, Heart, StepForward } from "lucide-react";

const students = [
  {
    department: "software",
    members: [
      { name: "ahmed tarek", url: "https://ahmed-profile.vercel.app" },
      { name: "ahmed abdellah", url: "" },
      { name: "habiba m. mohamed", url: "" },
      { name: "habiba mohamed", url: "" },
      { name: "malak mamdouh", url: "" },
      { name: "Hanin Said Ibrahim Ibrahim", url: "" },
      { name: "khaled samy", url: "https://github.com/KHALEDSAMY1" },
      { name: "zaid", url: "" },
    ].sort((a, b) => a.name.localeCompare(b.name)),
  },
  {
    department: "hardware",
    members: [
      { name: "Ibrahim Alhoseny", url: "" },
      { name: "Eslam wael", url: "" },
      { name: "Habiba", url: "" },
      { name: "Mayvel Rauof", url: "" },
      { name: "Ansam Mahmoud", url: "" },
      { name: "Donia Sobhy", url: "" },
      { name: "Donia Ashraf", url: "" },
      { name: "Ahmed Adel", url: "" },
    ].sort((a, b) => a.name.localeCompare(b.name)),
  },
  {
    department: "Networks",
    members: [
      { name: "Gomana", url: "" },
      { name: "Gamila Mohamed", url: "" },
      { name: "Habiba", url: "" },
      { name: "Mayvel Rauof", url: "" },
      { name: "Ansam Mahmoud", url: "" },
      { name: "Donia Sobhy", url: "" },
      { name: "Ahmed Adel", url: "" },
    ].sort((a, b) => a.name.localeCompare(b.name)),
  },
  {
    department: "AI",
    members: [
      { name: "Gamila Mohamed", url: "" },
      { name: "Ahmed Adel", url: "" },
    ].sort((a, b) => a.name.localeCompare(b.name)),
  },
];

const Footer = () => {
  return (
    <footer className="py-4">
      <h3 className="w-fit pb-1.5 text-orange-400 relative after:absolute after:h-0.5 after:w-full after:left-0 after:top-full after:bg-orange-400">
        Made With <Heart className="inline" size={17} /> By:
      </h3>

      <ul className="mt-5 grid gap-2 footer-teams-list justify-center">
        {students.map(({ department, members }) => (
          <li className="footer-card" key={department}>
            <h4>{department} Team</h4>
            <ul>
              {members.map(({ name, url }) => (
                <li key={name}>
                  {url ? (
                    <a
                      href={url}
                      target="_blank"
                      rel="nofollow"
                      className="flex gap-1.5 items-center p-1.5 transition duration-300 hover:bg-opacity-30 hover:bg-orange-500"
                    >
                      <StepForward size={14} />
                      {name}
                      <ExternalLink className="ml-auto" size={14} />
                    </a>
                  ) : (
                    <p className="flex gap-1.5 items-center p-1.5">
                      <StepForward size={14} />
                      {name}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </footer>
  );
};
export default Footer;
