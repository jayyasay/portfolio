import React, { useEffect, useRef, useState } from "react";
import { Document, Page } from "react-pdf";
import "react-pdf/dist/Page/TextLayer.css";
import "react-pdf/dist/Page/AnnotationLayer.css";
import { HiArrowSmLeft, HiArrowSmRight } from "react-icons/hi";
import styled from "styled-components";

const Flex = styled.div`
  display: flex;
  width: fit-content;
  background: #fff;
  filter: drop-shadow(-1px -2px 4px #ababab);
  margin: 0 auto 8px;
`;

const Button = styled.button`
  border: 0;
  background: transparent;

  &:hover {
    cursor: pointer;
  }
`;

const Pagination = styled.p`
  color: #000;
  font-size: 10px;
`;

const PdfPreview = styled.div`
  width: 100%;
`;

export default function Test() {
  const previewRef = useRef(null);
  const [pageWidth, setPageWidth] = useState(0);
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      setPageWidth(Math.floor(entry.contentRect.width));
    });

    observer.observe(previewRef.current);
    return () => observer.disconnect();
  }, []);

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
    setPageNumber(1);
  }

  function changePage(offset) {
    setPageNumber((prevPageNumber) => prevPageNumber + offset);
  }

  function previousPage() {
    changePage(-1);
  }

  function nextPage() {
    changePage(1);
  }

  return (
    <PdfPreview ref={previewRef}>
      {numPages > 1 && (
        <Flex>
          <Button
            type="button"
            aria-label="Previous CV page"
            disabled={pageNumber <= 1}
            onClick={previousPage}
          >
            <HiArrowSmLeft />
          </Button>
          <Pagination>Page {pageNumber} of {numPages}</Pagination>
          <Button
            type="button"
            aria-label="Next CV page"
            disabled={pageNumber >= numPages}
            onClick={nextPage}
          >
            <HiArrowSmRight />
          </Button>
        </Flex>
      )}
      <Document
        file={`${process.env.PUBLIC_URL}/paolojayyasay_cv_2027.pdf`}
        onLoadSuccess={onDocumentLoadSuccess}
        loading="Loading CV..."
      >
        {pageWidth > 0 && (
          <Page pageNumber={pageNumber} width={pageWidth} />
        )}
      </Document>
    </PdfPreview>
  );
}
