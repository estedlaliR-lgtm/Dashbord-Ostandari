import buildingMobile from './assets/login/mobile/building-mobile.svg';
import buildingShadow from './assets/login/mobile/building-shadow.svg';
import background1 from './assets/login/mobile/background-1.svg';
import background2 from './assets/login/mobile/background-2.svg';
import background3 from './assets/login/mobile/background-3.svg';
import background4 from './assets/login/mobile/background-4.svg';
import background5 from './assets/login/mobile/background-5.svg';
import ornamentMobile from './assets/login/mobile/ornament-mobile-right.svg';
import bottom1 from './assets/login/mobile/right-down-1.svg';
import bottom2 from './assets/login/mobile/right-down-2.svg';
import bottom3 from './assets/login/mobile/right-down-3.svg';

const mobileAssets = {
  '.login-mobile-photo': buildingMobile,
  '.login-mobile-photo-shadow': buildingShadow,
  '.login-mobile-curves img:nth-child(1)': background1,
  '.login-mobile-curves img:nth-child(2)': background2,
  '.login-mobile-curves img:nth-child(3)': background3,
  '.login-mobile-curves img:nth-child(4)': background4,
  '.login-mobile-curves img:nth-child(5)': background5,
  '.login-mobile-right-ornament': ornamentMobile,
  '.login-mobile-bottom-art img:nth-child(1)': bottom1,
  '.login-mobile-bottom-art img:nth-child(2)': bottom2,
  '.login-mobile-bottom-art img:nth-child(3)': bottom3,
};

export function mountLoginMobileAssets(root = document) {
  for (const [selector, source] of Object.entries(mobileAssets)) {
    root.querySelectorAll(selector).forEach((element) => {
      element.src = source;
    });
  }
}
