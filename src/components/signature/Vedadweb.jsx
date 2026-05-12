import React from 'react'

export default function Vedadweb({ color }) {
  const currentYear = new Date().getFullYear()

  return (
    <div className="border-t border-gray-700/50 mt-12 mb-12 md:mb-0  pt-8 flex flex-col md:flex-row justify-center items-center">
      <div className="flex items-center gap-2 text-gray-300 mb-4 md:mb-0" dir="ltr">
        <span>Made with</span>
        <span>LOVE</span>
        <span>
          by{' '}
          <a
            href="https://www.vedadweb.ir"
            className={color}
          >
            VedadWeb
          </a>{' '}
          © {currentYear}
        </span>
      </div>
    </div>
  )
}
