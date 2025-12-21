import React from 'react';
import { FaFacebook, } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
const Footer = () => {
    return (
      <div className="bg-base-300 ">
        <div className="mx-auto w-10/12">
          <footer className="footer sm:footer-horizontal  text-base-content p-8">
            <nav>
              <h6 className="footer-title text-gradiant">Services</h6>
              <a className="link link-hover">Branding</a>
              <a className="link link-hover">Design</a>
              <a className="link link-hover">Marketing</a>
              <a className="link link-hover">Advertisement</a>
            </nav>
            <nav>
              <h6 className="footer-title text-gradiant">Company</h6>
              <a className="link link-hover">About us</a>
              <a className="link link-hover">Contact</a>
              <a className="link link-hover">Jobs</a>
              <a className="link link-hover">Press kit</a>
            </nav>
            <nav>
              <h6 className="footer-title text-gradiant">Social</h6>
              <div className="flex">
                Facebook - <FaFacebook />
              </div>
              <div className="flex">
                X - <FaXTwitter />
              </div>
              <div className="flex">
                Instagram - <FaInstagram />
              </div>

              <div className="grid grid-flow-col gap-4"></div>
            </nav>
          </footer>

          <div className="w-10/12 mx-auto pb-8">
            <p className="text-center">
              Copyright © {new Date().getFullYear()} - All right reserved by{" "}
              <strong className="text-gradiant">BookCourier</strong>
            </p>
          </div>
        </div>
      </div>
    );
};

export default Footer;