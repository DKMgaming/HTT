import React from 'react';
import { Menu, Radio } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Header = ({ onMobileMenuToggle }) => {
  return (
    <header className="bg-white border-b shadow-sm sticky top-0 z-30">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center">
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden mr-2"
            onClick={onMobileMenuToggle}
          >
            <Menu className="w-5 h-5" />
          </Button>
          <div className="flex items-center">
            <Radio className="w-8 h-8 text-blue-600 mr-3" />
            <div>
              <h1 className="text-lg font-bold text-gray-900">
                Cục Tần số Vô tuyến điện
              </h1>
              <p className="text-sm text-gray-600 hidden sm:block">
                Hệ tri thức và quy trình nghiệp vụ
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right hidden sm:block">
            <p className="text-sm text-gray-600">Cập nhật: 13/12/2024</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

