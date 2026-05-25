import Link from "next/link";
import "./styles.css";

const NavigatorPages = () => {

    type LinkType = {
        name: string,
        link: string
    };

    const enlaces: LinkType[] = [
        {
            name: "Home",
            link: "/"
        },
        {
            name: "People",
            link: "/people"
        },
        {
            name: "Planets",
            link: "/planets"
        },
        {
            name: "Films",
            link: "/films"
        },
        {
            name: "Species",
            link: "/species"
        },
        {
            name: "Vehicles",
            link: "/vehicles"
        },
        {
            name: "Starships",
            link: "/starships"
        },
               {
            name: "Random",
            link: "/random"
        }
    ];

    return (
        <div className="NavigatorPages">
            {enlaces.map((e) => (
                <Link className="NavigatorLink" key={e.link} href={e.link}>
                    <p>{e.name}</p>
                </Link>
            ))}
        </div>
    );
};

export default NavigatorPages;