const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8 px-4 mt-12">
      <div className="container mx-auto max-w-md">
        <div className="flex items-center justify-center mb-6">
          <div className="bg-white rounded-full p-2 mr-2">
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold">RideSync</h3>
        </div>
        
        <p className="text-center text-gray-300 mb-6">
          Compare ride services and find the best option for your journey. Save time and money with RideSync.
        </p>
        
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <h4 className="font-semibold mb-2">Company</h4>
            <ul className="space-y-1 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-2">Support</h4>
            <ul className="space-y-1 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="flex justify-center space-x-4 mb-6">
          <a href="#" className="text-gray-400 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12z" />
            </svg>
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
            </svg>
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C6.477 2 2 6.477 2 12c0 5.523 4.477 10 10 10s10-4.477 10-10c0-5.523-4.477-10-10-10zm3.7 14.077c-.1.175-.394.325-.715.325h-1.676c-.527 0-.965-.306-1.176-.801-.087-.19-.35-.964-.512-1.361-.087-.213-.263-.256-.367-.256-.224 0-.446.105-.568.467-.193.563-.714 1.509-1.001 1.509-.139 0-.278-.07-.278-.256 0-.148.927-2.406 1.299-3.293.093-.256.046-.465-.174-.465-.139 0-.35.07-.801.35-.405.256-.78.446-1.091.446-.278 0-.35-.148-.35-.256 0-.148.174-.43.463-.895.24-.38.683-1.102.913-1.509.35-.64.814-.64 1.001-.64h.209c.174 0 .244.035.33.214.35.724.804 1.724.931 2.053.087.213.131.33.218.33.07 0 .157-.078.27-.243.385-.554.717-1.033.97-1.033.087 0 .157.035.157.13 0 .149-.643 1.509-.824 1.861-.14.273-.14.394 0 .64.122.214.543.63.802.934.556.64.964 1.178 1.073 1.337.122.183.122.297 0 .41z" />
            </svg>
          </a>
        </div>
        
        <div className="text-center text-xs text-gray-500">
          <p>© {new Date().getFullYear()} RideSync. All rights reserved.</p>
          <p className="mt-1">Made with ♥ for better urban mobility</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;