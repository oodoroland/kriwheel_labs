import Link from "next/link";
import { useId } from "react";
import { routes } from "@/content/routes";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * Horizontal logo for dark surfaces, from the supplied brand file logo-horizontal-dark.svg:
 * brand gradients on the K, cream wordmark. (logo-horizontal-light.svg differs only in a
 * midnight wordmark; add a tone prop if the logo is ever placed on a light surface.)
 * Inline so it needs no request.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <Link href={routes.home} aria-label={`${site.name} home`} className={cn("inline-flex shrink-0", className)}>
      <LogoArtwork />
    </Link>
  );
}

/** Gradient ids are per instance: the logo appears more than once on a page (header, menu, footer). */
function LogoArtwork() {
  const id = useId();
  return (
    <svg aria-hidden="true" viewBox="-8 -8 1296 199" className="h-7 w-auto lg:h-8">
      <defs>
        <linearGradient id={`${id}-stem`} x1="0" y1="0" x2="0.15" y2="1">
          <stop stopColor="#faeee3" />
          <stop offset=".52" stopColor="#f7e9df" />
          <stop offset=".78" stopColor="#a34b94" />
          <stop offset="1" stopColor="#bc3c98" />
        </linearGradient>
        <linearGradient id={`${id}-upper`} x1=".7" y1="0" x2=".25" y2="1">
          <stop stopColor="#ff8627" />
          <stop offset=".5" stopColor="#f47a26" />
          <stop offset="1" stopColor="#a63c37" />
        </linearGradient>
        <linearGradient id={`${id}-lower`} x1="0" y1="0" x2=".6" y2=".65">
          <stop stopColor="#9b4c91" />
          <stop offset=".35" stopColor="#f9ebe1" />
          <stop offset="1" stopColor="#faeee3" />
        </linearGradient>
        <linearGradient id={`${id}-orbit`} x1="0" y1=".7" x2="1" y2=".2">
          <stop stopColor="#ff962d" />
          <stop offset=".45" stopColor="#fa5351" />
          <stop offset="1" stopColor="#a51c91" />
        </linearGradient>
      </defs>
      <path fill={`url(#${id}-stem)`} d="M43 125 79 15Q84 1 99 1H142Q151 1 148 9L117 99Q75 119 43 125ZM34 161Q70 155 104 141L95 168Q90 182 78 182H33Q25 182 27 175Z" />
      <path fill={`url(#${id}-upper)`} d="M127 94 137 65 197 8Q205 1 215 1H261Q266 1 262 5L211 52Q176 73 127 94Z" />
      <path fill={`url(#${id}-lower)`} d="M138 124 182 94 261 175Q265 182 257 182H197Q188 182 182 175Z" />
      <path fill={`url(#${id}-orbit)`} d="M46 93C15 110 -3 131 1 147 8 175 54 163 101 142 151 119 192 82 219 51 176 75 131 103 85 122 55 135 29 140 25 129 21 121 32 108 43 102Z" />
      <g fill="#faeee3">
        <g transform="translate(300 151.4) scale(.077 -.077)">
          <path transform="translate(0 0)" d="M111 0H419V410L616 639L1037 0H1392L819 846L1377 1490H1008L640 1060C566 971 492 883 419 795V1490H111Z" />
          <path transform="translate(1376 0)" d="M104 0H399V572C399 731 488 815 609 815C659 815 714 811 736 810V1061C712 1062 683 1063 649 1063C510 1063 430 1003 391 876H388V1056H104Z" />
          <path transform="translate(2112 0)" d="M104 0H399V1056H104ZM251 1189C348 1189 419 1256 419 1346C419 1436 348 1503 251 1503C154 1503 83 1436 83 1346C83 1256 154 1189 251 1189Z" />
          <path transform="translate(2587 0)" d="M337 0H640L764 420C790 509 814 603 838 697C862 603 886 509 911 420L1034 0H1339L1664 1056H1351L1255 687C1224 562 1196 429 1167 298C1136 429 1104 563 1071 687L971 1056H705L604 687C571 562 539 428 507 297C478 428 449 562 417 687L320 1056H12Z" />
          <path transform="translate(4235 0)" d="M399 587C399 751 484 824 606 824C729 824 800 749 800 607V0H1094V661C1094 928 949 1078 724 1078C575 1078 470 1013 399 897V1490H104V0H399Z" />
          <path transform="translate(5406 0)" d="M586 -24C842 -24 1046 122 1085 332H816C789 250 710 197 595 197C440 197 350 298 345 454H1096V533C1096 855 887 1080 576 1080C273 1080 58 849 58 527C58 206 266 -24 586 -24ZM347 642C363 774 450 856 582 856C715 856 803 774 818 642Z" />
          <path transform="translate(6528 0)" d="M586 -24C842 -24 1046 122 1085 332H816C789 250 710 197 595 197C440 197 350 298 345 454H1096V533C1096 855 887 1080 576 1080C273 1080 58 849 58 527C58 206 266 -24 586 -24ZM347 642C363 774 450 856 582 856C715 856 803 774 818 642Z" />
          <path transform="translate(7650 0)" d="M399 1490H104V0H399Z" />
          <g transform="translate(8125 0)">
            <path transform="translate(0 0)" d="M155 0H1025V122H291V1490H155Z" />
            <path transform="translate(1051 0)" d="M441 -16C631 -16 736 75 782 173H785V0H913V732C913 935 752 1075 517 1075C278 1075 107 931 101 740H231C237 864 355 959 517 959C678 959 785 863 785 732V716C785 633 700 630 503 603C255 571 77 514 77 295C77 88 240 -16 441 -16ZM457 101C311 101 208 168 208 289C208 416 320 466 497 491C636 510 748 528 785 561V413C785 230 668 101 457 101Z" />
            <path transform="translate(2064 0)" d="M615 -19C886 -19 1075 201 1075 528C1075 855 885 1075 615 1075C456 1075 317 992 259 857H257V1490H129V0H255V200H256C322 63 456 -19 615 -19ZM597 99C385 99 248 267 248 528C248 789 385 958 597 958C798 958 945 803 945 528C945 253 798 99 597 99Z" />
            <path transform="translate(3181 0)" d="M483 -21C712 -21 877 98 877 289C877 437 784 518 593 564L418 605C298 633 229 682 229 774C229 883 326 964 476 964C629 964 723 877 730 740H856C847 950 694 1077 476 1077C253 1077 100 952 100 774C100 625 200 535 391 490L565 449C678 423 748 379 748 287C748 172 645 92 480 92C312 92 215 174 205 316H77C89 97 255 -21 483 -21Z" />
          </g>
        </g>
      </g>
    </svg>
  );
}
