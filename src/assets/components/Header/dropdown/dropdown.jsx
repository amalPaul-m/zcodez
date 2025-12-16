import '../header.css';

const Dropdown = () => {
    return (
        <>
        <div id="mega-menu-full-dropdown" className="backdrop-blur-md mt-1 bg-neutral-primary-soft border-default shadow-xs">
                <div className="grid px-4 py-5 mx-auto text-heading sm:grid-cols-2 md:grid-cols-3 md:px-6">
                    <ul aria-labelledby="mega-menu-full-dropdown-button">
                        <li className='hover:border-l-2 hover:text-blue-400'>
                            <a href="#" className="block p-3 rounded-lg hover:bg-neutral-secondary-medium">
                                <div className="font-semibold">Online Stores</div>
                                <span className="text-sm text-body">Connect with third-party tools that you're already using.</span>
                            </a>
                        </li>
                        <li className='hover:border-l-2 hover:text-blue-400'>
                            <a href="#" className="block p-3 rounded-lg hover:bg-neutral-secondary-medium">
                                <div className="font-semibold">Segmentation</div>
                                <span className="text-sm text-body">Connect with third-party tools that you're already using.</span>
                            </a>
                        </li>
                        <li className='hover:border-l-2 hover:text-blue-400'>
                            <a href="#" className="block p-3 rounded-lg hover:bg-neutral-secondary-medium">
                                <div className="font-semibold">Marketing CRM</div>
                                <span className="text-sm text-body">Connect with third-party tools that you're already using.</span>
                            </a>
                        </li>
                    </ul>
                    <ul>
                        <li className='hover:border-l-2 hover:text-blue-400'>
                            <a href="#" className="block p-3 rounded-lg hover:bg-neutral-secondary-medium">
                                <div className="font-semibold">Online Stores</div>
                                <span className="text-sm text-body">Connect with third-party tools that you're already using.</span>
                            </a>
                        </li>
                        <li className='hover:border-l-2 hover:text-blue-400'>
                            <a href="#" className="block p-3 rounded-lg hover:bg-neutral-secondary-medium">
                                <div className="font-semibold">Segmentation</div>
                                <span className="text-sm text-body">Connect with third-party tools that you're already using.</span>
                            </a>
                        </li>
                        <li className='hover:border-l-2 hover:text-blue-400'>
                            <a href="#" class="block p-3 rounded-lg hover:bg-neutral-secondary-medium">
                                <div class="font-semibold">Marketing CRM</div>
                                <span class="text-sm text-body">Connect with third-party tools that you're already using.</span>
                            </a>
                        </li>
                    </ul>
                    <ul class="hidden md:block">
                        <li className='hover:border-l-2 hover:text-blue-400'>
                            <a href="#" className="block p-3 rounded-lg hover:bg-neutral-secondary-medium">
                                <div className="font-semibold">Audience Management</div>
                                <span className="text-sm text-body">Connect with third-party tools that you're already using.</span>
                            </a>
                        </li>
                        <li className='hover:border-l-2 hover:text-blue-400'>
                            <a href="#" className="block p-3 rounded-lg hover:bg-neutral-secondary-medium">
                                <div className="font-semibold">Creative Tools</div>
                                <span className="text-sm text-body">Connect with third-party tools that you're already using.</span>
                            </a>
                        </li>
                        <li className='hover:border-l-2 hover:text-blue-400'>
                            <a href="#" className="block p-3 rounded-lg hover:bg-neutral-secondary-medium">
                                <div className="font-semibold">Marketing Automation</div>
                                <span className="text-sm text-body">Connect with third-party tools that you're already using.</span>
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </>
    );
};
export default Dropdown;