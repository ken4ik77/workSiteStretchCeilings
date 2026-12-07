import Link from "next/link";
import css from "./SideBar.module.css";

const SideBar = () => {
  return (
    <div className={css["sideBar"]}>
      <div>
        <img src="" alt="" />
        <h3 className="">StelyaPro</h3>
        <p className="">Натяжні стелі • Виробництво</p>
      </div>
      <div>
        <h4 className=""></h4>
        <ul>
          <li className="">
            <img src="" alt="" />
            <Link href="/dashboard"> Дашборд</Link>
          </li>
          <li className="">
            <img src="" alt="" />
            <Link href="/design-data"> Конструктор і Кошторис</Link>
          </li>
          <li className="">
            <img src="" alt="" />
            <Link href="/installation-schedule"> Календар монтажів</Link>
          </li>
          <li className="">
            <img src="" alt="" />
            <Link href="/storage-material"> Склад і Матеріали</Link>
          </li>
          <li className="">
            <img src="" alt="" />
            <Link href="/appointments"> Працівники та Зміни</Link>
          </li>
          <li className="">
            <img src="" alt="" />
            <Link href="/order"> Воронка замовлень</Link>
          </li>
        </ul>
      </div>
      <div>
        <p className=""></p>
        <p className=""></p>
        <p className=""></p>
        <p className=""></p>
      </div>
    </div>
  );
};

export default SideBar;
