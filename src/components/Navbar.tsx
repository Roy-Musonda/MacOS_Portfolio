import dayjs from "dayjs";
import { navIcons, navLinks } from "@constants/index";

const Navbar = () => {
  return (
    <nav className="">
      <div>
        <img src="/images/logo.svg" alt="logo" />
        <p className="font-bold">Chama's Portfolio</p>

        <ul>
          {navLinks.map(({ id, name }) => (
            <li key={id} className="cursor-pointer hover:bg-gray-200 p-1">
              <p>{name}</p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <ul>
          {navIcons.map(({ id, img }) => (
            <li key={id}>
              <img src={img} className="icon-hover" alt={`icon-${id}`} />
            </li>
          ))}
        </ul>

        <time>{dayjs().format("ddd MMM D h:mm A")}</time>
      </div>
    </nav>
  );
};

export default Navbar;
