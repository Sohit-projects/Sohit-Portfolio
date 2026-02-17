
export default function ContactCard({personalLinks}) {    
    const Icon = personalLinks.icon;
    return (
        <div
            className="bg-white dark:bg-gray-800 px-4 mx-2 rounded-lg p-6 shadow-md dark:shadow-lg hover:shadow-xl transition-shadow duration-300"
        >
            <a href={personalLinks.link} target="_blank" rel="noopener noreferrer"
                
                className="flex text-gray-800 dark:text-white hover:text-gray-500 dark:hover:text-gray-300 text-xl font-semibold"
            > <Icon size={30} />
              <span className="ml-2">{personalLinks.name}</span>
            </a>
        </div>
    );
}