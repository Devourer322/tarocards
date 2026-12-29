#import "ArkanaStoreKitCatalog.h"
#import "ArcanaMobile-Swift.h"

@implementation ArkanaStoreKitCatalog

RCT_EXPORT_MODULE();

+ (BOOL)requiresMainQueueSetup
{
  return NO;
}

RCT_EXPORT_METHOD(fetchSubscriptionProducts:(NSArray<NSString *> *)productIds
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
{
  [ArkanaStoreKitCatalogBridge fetchSubscriptionProducts:productIds
                                              completion:^(NSArray *_Nullable rows, NSError *_Nullable error) {
    if (error != nil) {
      reject(@"E_STOREKIT", error.localizedDescription, error);
      return;
    }
    resolve(rows ?: @[]);
  }];
}

@end