#import "KycValidate.h"

@implementation KycValidate
RCT_EXPORT_MODULE()

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:
    (const facebook::react::ObjCTurboModule::InitParams &)params
{
    return std::make_shared<facebook::react::NativeKycValidateSpecJSI>(params);
}

@end
