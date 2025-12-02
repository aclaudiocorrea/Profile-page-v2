import { RiStarFill } from "react-icons/ri";

export default function FansBadge({ totalFans = "0", className = "" }) {
    return (
        <div
            className={`flex items-center gap-3 bg-stone-200/55 border border-stone-200/50 rounded-full px-3 py-1.5 w-fit ${className}`}
        >
            <RiStarFill className="w-5 h-5 text-amber-500" />
            <span className="text-sm font-medium text-gray-700">Fãs</span>
            <span className="text-xs font-bold text-gray-800 bg-white rounded-full px-2 py-0.5">
                {totalFans}
            </span>
        </div>
    );
}
