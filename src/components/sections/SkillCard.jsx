export default function SkillCard({ skill }) {
    return (
        <div className="grid grid-cols-2 bg-white dark:bg-gray-800 p-6 rounded-lg">
            {skill.details.map((Icon, index) => (
                <Icon key={index} className="text-4xl text-gray-500 dark:text-gray-400 m-2" />
            ))}
            
        </div>
    );
}