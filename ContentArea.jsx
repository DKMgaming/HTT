import React from 'react';
import { FileText, Calendar, Building } from 'lucide-react';

const ContentArea = ({ documentData, activeSection }) => {
  const findSectionById = (sections, id) => {
    for (const section of sections) {
      if (section.id === id) return section;
      if (section.subsections) {
        const found = findSectionById(section.subsections, id);
        if (found) return found;
      }
    }
    return null;
  };

  const currentSection = activeSection 
    ? findSectionById(documentData.sections, activeSection)
    : null;

  const renderSubsections = (subsections, level = 0) => {
    if (!subsections) return null;

    return (
      <div className={`ml-${level * 6} mt-4`}>
        {subsections.map((subsection) => (
          <div key={subsection.id} className="mb-4">
            <h4 className={`font-semibold text-gray-800 mb-2 ${
              level === 0 ? 'text-lg' : level === 1 ? 'text-base' : 'text-sm'
            }`}>
              {subsection.id}. {subsection.title}
            </h4>
            {subsection.content && (
              <div className="text-gray-600 leading-relaxed">
                {subsection.content.map((paragraph, index) => (
                  <p key={index} className="mb-2">{paragraph}</p>
                ))}
              </div>
            )}
            {subsection.subsections && renderSubsections(subsection.subsections, level + 1)}
          </div>
        ))}
      </div>
    );
  };

  if (!activeSection) {
    return (
      <div className="flex-1 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
                <FileText className="w-10 h-10 text-blue-600" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {documentData.title}
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Tài liệu hướng dẫn toàn diện về hoạt động quản lý, quy hoạch tần số và cấp giấy phép sử dụng tần số vô tuyến điện
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white p-6 rounded-lg border shadow-sm">
              <div className="flex items-center mb-4">
                <Building className="w-8 h-8 text-blue-600 mr-3" />
                <h3 className="text-lg font-semibold">Quản lý nội bộ</h3>
              </div>
              <p className="text-gray-600">
                Hướng dẫn chi tiết về hoạt động quản lý, điều hành nội bộ của Cục Tần số vô tuyến điện
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border shadow-sm">
              <div className="flex items-center mb-4">
                <Calendar className="w-8 h-8 text-green-600 mr-3" />
                <h3 className="text-lg font-semibold">Quy hoạch tần số</h3>
              </div>
              <p className="text-gray-600">
                Các nguyên tắc, quy trình xây dựng và phê duyệt quy hoạch tần số vô tuyến điện
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border shadow-sm">
              <div className="flex items-center mb-4">
                <FileText className="w-8 h-8 text-purple-600 mr-3" />
                <h3 className="text-lg font-semibold">Cấp giấy phép</h3>
              </div>
              <p className="text-gray-600">
                Thủ tục và quy trình cấp các loại giấy phép sử dụng tần số vô tuyến điện
              </p>
            </div>
          </div>

          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">
              Hướng dẫn sử dụng
            </h3>
            <p className="text-blue-800">
              Sử dụng menu bên trái để điều hướng qua các phần khác nhau của tài liệu. 
              Mỗi phần chứa thông tin chi tiết về các quy trình và thủ tục cụ thể.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {currentSection.title}
          </h1>
          {currentSection.description && (
            <p className="text-lg text-gray-600 leading-relaxed">
              {currentSection.description}
            </p>
          )}
        </div>

        {currentSection.subsections && (
          <div className="prose prose-lg max-w-none">
            {renderSubsections(currentSection.subsections)}
          </div>
        )}

        {!currentSection.subsections && (
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-600">
              Nội dung chi tiết cho mục này sẽ được cập nhật trong phiên bản tiếp theo.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContentArea;

