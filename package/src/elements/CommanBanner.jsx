import React from 'react'
import { Link } from 'react-router-dom';

const CommanBanner = (props) => {
    // Allow pages to override the banner heading level. Blog detail pages pass
    // titleTag="div" so the post title can be the single <h1> on the page.
    const TitleTag = props.titleTag || 'h1';
    return (
        <div className="slidearea bannerside">
            <div className="side-contact-info">
                <ul>
                    <li><i className="fas fa-phone-alt"></i> <a href="tel:+919987241424">+91 998 724 1424</a></li>
                    <li><i className="fas fa-envelope"></i> hello@interiorsinmumbai.com</li>
                </ul>
            </div>
            <div className="dz-bnr-inr style-1 overlay-left"
                style={{ backgroundImage: `url(${props.bgImage})` }}
            >
                <div className="container-fluid">
                    <div className="dz-bnr-inr-entry">
                        <TitleTag>{props.mainTitle}</TitleTag>
                        <nav className="breadcrumb-row" aria-label="Breadcrumb">
                            <ul className="breadcrumb">
                                <li className="breadcrumb-item"><Link to={"/"}>{props.parentTitle}</Link></li>
                                <li className="breadcrumb-item" aria-current="page">{props.pageName}</li>
                            </ul>
                        </nav>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CommanBanner
