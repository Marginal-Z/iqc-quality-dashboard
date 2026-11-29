// Display-only catalog shared by classic dashboard scripts and authenticated
// ES modules (side-effect import). Never replace QMS codes or source names.
(() => {
  const locations = Object.freeze({TXXC:'Tangxia',STTH:'Thailand',YTXC:'Yantian',BSXC:'Bonded Zone',AHXC:'Anhui',PHXC:'PH',DGXC:'Dongguan'});
  globalThis.IQCFactoryBrand = Object.freeze({
    displayName(code, sourceName) {
      return Object.hasOwn(locations,code) ? 'SHARETRONIC '+locations[code] : String(sourceName || code || '');
    }
  });
})();
