package com.kycvalidate

import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.module.annotations.ReactModule

@ReactModule(name = KycValidateModule.NAME)
class KycValidateModule(reactContext: ReactApplicationContext) :
  NativeKycValidateSpec(reactContext) {

  override fun getName(): String {
    return NAME
  }

  companion object {
    const val NAME = "KycValidate"
  }
}
