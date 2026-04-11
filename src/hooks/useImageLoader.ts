import { useState, useEffect, useRef } from 'react';

/**
 * 이미지를 로드하고, 선택적으로 체커보드 배경을 투명하게 변환하는 Hook.
 * 체커보드 = 일정한 무채색(R≈G≈B) 패턴. 캐릭터 픽셀은 유채색(R≠G≠B)이므로 구분 가능.
 */
export const useImage = (src: string, removeCheckerboard?: boolean): [HTMLImageElement | undefined, boolean] => {
  const [image, setImage] = useState<HTMLImageElement | undefined>();
  const [loaded, setLoaded] = useState(false);
  const shouldRemove = useRef(removeCheckerboard ?? false);

  useEffect(() => {
    const img = new window.Image();
    img.crossOrigin = 'anonymous';
    img.src = src;
    img.onload = () => {
      if (shouldRemove.current) {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0);
          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const data = imageData.data;
          
          for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            
            // 무채색(회색 계열) 판정: R,G,B 차이가 매우 작고, 특정 밝기 범위 내
            const maxC = Math.max(r, g, b);
            const minC = Math.min(r, g, b);
            const chroma = maxC - minC; // 유채색 정도
            
            // 채도가 매우 낮은(chroma < 15) 회색 계열이면서
            // 밝기가 체커보드 범위(100~255)에 있으면 투명 처리
            if (chroma < 15 && maxC > 100) {
              data[i + 3] = 0;
            }
          }
          
          ctx.putImageData(imageData, 0, 0);
          
          const processedImg = new window.Image();
          processedImg.src = canvas.toDataURL();
          processedImg.onload = () => {
            setImage(processedImg);
            setLoaded(true);
          };
          return;
        }
      }
      
      setImage(img);
      setLoaded(true);
    };
    img.onerror = () => {
      console.error(`Failed to load image: ${src}`);
    };
  }, [src]);

  return [image, loaded];
};
