import React, { useState } from 'react';
import { Button, Modal } from 'antd';

const Ex7: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <>
      <Button type="primary" onClick={() => setIsModalOpen(true)}>
        Open Modal
      </Button>
      <Modal
        title="Cảnh báo"
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
      >
        <p>Lỗi kết nối máy chủ</p>
      </Modal>
    </>
  );
};

export default Ex7;